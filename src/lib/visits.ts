export type VisitSnapshot = {
  total: number
  path: string
  pathCount: number | null
  updatedAt: string | null
}

export type VisitState = 'loading' | 'ready' | 'unavailable'

const IGNORE = new Set(['/about/history', '/index'])
const SAME_PATH_MS = 1600

let lastPath: string | null = null
let lastAt = 0

type Listener = (snapshot: VisitSnapshot) => void
const listeners = new Set<Listener>()

export function subscribeVisits(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function emit(snapshot: VisitSnapshot) {
  listeners.forEach((listener) => listener(snapshot))
}

export function normalizePath(pathname: string) {
  const clean = pathname.replace(/\/$/, '') || '/'
  return clean
}

export function shouldCountPath(pathname: string) {
  const path = normalizePath(pathname)
  if (IGNORE.has(path)) return false
  const now = Date.now()
  if (lastPath === path && now - lastAt < SAME_PATH_MS) return false
  lastPath = path
  lastAt = now
  return true
}

export function formatVisits(value: number) {
  return String(Math.max(0, Math.floor(value))).padStart(6, '0')
}

export function formatVisitTime(iso: string) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

async function requestVisits(path: string, method: 'GET' | 'POST', signal?: AbortSignal) {
  const url = method === 'GET' ? `/api/visits?path=${encodeURIComponent(path)}` : '/api/visits'
  const response = await fetch(url, {
    method,
    headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
    body: method === 'POST' ? JSON.stringify({ path }) : undefined,
    credentials: 'same-origin',
    keepalive: method === 'POST',
    signal,
  })
  if (!response.ok) throw new Error(`visits ${response.status}`)
  const data = (await response.json()) as Partial<VisitSnapshot> & { ok?: boolean }
  if (data.ok !== true || typeof data.total !== 'number') throw new Error('visits payload')
  return {
    total: data.total,
    path: typeof data.path === 'string' ? data.path : path,
    pathCount: typeof data.pathCount === 'number' ? data.pathCount : null,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
  } satisfies VisitSnapshot
}

export async function readVisits(pathname: string, signal?: AbortSignal) {
  return requestVisits(normalizePath(pathname), 'GET', signal)
}

export async function reportVisit(pathname: string) {
  if (!shouldCountPath(pathname)) return null
  try {
    const snapshot = await requestVisits(normalizePath(pathname), 'POST')
    emit(snapshot)
    return snapshot
  } catch {
    return null
  }
}
