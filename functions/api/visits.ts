/**
 * Public visit counter.
 * Binding: existing D1 `DB` (project-studio-design).
 * Tables: site_visits, site_visits_throttle only.
 * Never DROP/ALTER other objects. Never persist raw IP.
 */

type VisitRow = { count: number; updated_at: string }
type ThrottleRow = { hits: number; window_start: number }

type D1Prepared = {
  bind: (...values: (string | number)[]) => D1Prepared
  first: <T>() => Promise<T | null>
  run: () => Promise<unknown>
}

type D1Database = {
  prepare: (query: string) => D1Prepared
  batch: (statements: D1Prepared[]) => Promise<unknown>
}

type VisitEnv = { DB?: D1Database }

type PagesContext = {
  request: Request
  env: VisitEnv
}

const BOT = /bot|crawl|spider|slurp|preview|headless|httpclient|monitor|pingdom|wget|curl/i
const BURST_SEC = 8
const DAY_CAP = 80
const STATIC_PATHS = new Set([
  '/',
  '/projects',
  '/visual',
  '/research',
  '/journal',
  '/about',
  '/history',
])
const DYNAMIC_PATH = /^\/(projects|research|journal)\/[a-z0-9-]+$/

const SQL = {
  createVisits: `CREATE TABLE IF NOT EXISTS site_visits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  ) STRICT`,
  createThrottle: `CREATE TABLE IF NOT EXISTS site_visits_throttle (
    token TEXT PRIMARY KEY,
    hits INTEGER NOT NULL,
    window_start INTEGER NOT NULL
  ) STRICT`,
  createThrottleIndex: `CREATE INDEX IF NOT EXISTS site_visits_throttle_window ON site_visits_throttle (window_start)`,
  read: 'SELECT count, updated_at FROM site_visits WHERE key = ?',
  bump: `INSERT INTO site_visits (key, count, updated_at) VALUES (?, 1, ?)
    ON CONFLICT(key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`,
  throttleRead: 'SELECT hits, window_start FROM site_visits_throttle WHERE token = ?',
  throttleBump: `INSERT INTO site_visits_throttle (token, hits, window_start) VALUES (?, 1, ?)
    ON CONFLICT(token) DO UPDATE SET
      hits = CASE WHEN window_start = excluded.window_start THEN hits + 1 ELSE 1 END,
      window_start = excluded.window_start`,
  throttleCleanup: 'DELETE FROM site_visits_throttle WHERE window_start < ?',
}

function json(body: { ok: false } | Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

function fail(status = 503) {
  return json({ ok: false }, status)
}

function allowedPath(path: string) {
  return STATIC_PATHS.has(path) || DYNAMIC_PATH.test(path)
}

function normalizePath(value: unknown) {
  if (typeof value !== 'string' || value.length > 160) return null
  if (!value.startsWith('/') || value.includes('?') || value.includes('#') || value.includes('..')) {
    return null
  }
  const clean = value.replace(/\/$/, '') || '/'
  if (clean === '/about/history' || clean === '/index') return '/'
  if (!allowedPath(clean)) return null
  return clean
}

function isBot(request: Request) {
  const ua = request.headers.get('user-agent') || ''
  if (!ua || BOT.test(ua)) return true
  const purpose = `${request.headers.get('purpose') || ''} ${request.headers.get('sec-purpose') || ''}`
  return /prefetch/i.test(purpose)
}

async function hashToken(value: string) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((n) => n.toString(16).padStart(2, '0')).join('')
}

async function ensureSchema(db: D1Database) {
  await db.prepare(SQL.createVisits).run()
  await db.prepare(SQL.createThrottle).run()
  await db.prepare(SQL.createThrottleIndex).run()
}

async function readKey(db: D1Database, key: string) {
  return db.prepare(SQL.read).bind(key).first<VisitRow>()
}

async function snapshot(db: D1Database, path: string) {
  const total = await readKey(db, 'total')
  const page = await readKey(db, `path:${path}`)
  return {
    ok: true as const,
    total: total?.count ?? 0,
    path,
    pathCount: page?.count ?? 0,
    updatedAt: total?.updated_at ?? null,
  }
}

async function increment(db: D1Database, path: string) {
  const now = new Date().toISOString()
  await db.batch([
    db.prepare(SQL.bump).bind('total', now),
    db.prepare(SQL.bump).bind(`path:${path}`, now),
  ])
}

async function burstLimited(request: Request, path: string) {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || '0'
    const token = await hashToken(`burst|${ip}|${path}`)
    const cache = caches.default
    const probe = new Request(`https://visits.internal/${token}`)
    if (await cache.match(probe)) return true
    await cache.put(probe, new Response('1', { headers: { 'Cache-Control': `max-age=${BURST_SEC}` } }))
    return false
  } catch {
    return false
  }
}

async function dayLimited(db: D1Database, request: Request) {
  const ip = request.headers.get('CF-Connecting-IP') || '0'
  const day = Math.floor(Date.now() / 86_400_000)
  const token = await hashToken(`day|${ip}|${day}`)
  const row = await db.prepare(SQL.throttleRead).bind(token).first<ThrottleRow>()
  if (row && row.window_start === day && row.hits >= DAY_CAP) return true
  await db.prepare(SQL.throttleBump).bind(token, day).run()
  if (Math.random() < 0.05) {
    await db.prepare(SQL.throttleCleanup).bind(day - 2).run()
  }
  return false
}

export async function onRequestGet(context: PagesContext) {
  const db = context.env.DB
  if (!db) return fail(503)
  const path = normalizePath(new URL(context.request.url).searchParams.get('path') || '/')
  if (!path) return fail(400)
  try {
    await ensureSchema(db)
    return json(await snapshot(db, path))
  } catch {
    return fail(503)
  }
}

export async function onRequestPost(context: PagesContext) {
  const db = context.env.DB
  if (!db) return fail(503)
  const type = context.request.headers.get('content-type') || ''
  if (!type.includes('application/json')) return fail(400)

  let path: string | null = null
  try {
    const body = (await context.request.json()) as { path?: unknown }
    path = normalizePath(body.path)
  } catch {
    return fail(400)
  }
  if (!path) return fail(400)

  try {
    await ensureSchema(db)
    const skip = isBot(context.request) || (await burstLimited(context.request, path)) || (await dayLimited(db, context.request))
    if (!skip) await increment(db, path)
    return json(await snapshot(db, path))
  } catch {
    return fail(503)
  }
}
