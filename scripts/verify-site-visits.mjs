/**
 * Local-only check: visit migration does not touch other tables.
 * Always uses wrangler --local. Never --remote.
 */
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const migration = readFileSync(resolve(root, 'migrations/0001_site_visits.sql'), 'utf8')

if (/\b(drop|alter)\s+table\b/i.test(migration) || /\b(comments|sessions|conversations|messages)\b/i.test(migration)) {
  throw new Error('Migration file must not mention or alter other application tables.')
}

function d1(args) {
  const result = spawnSync(
    'npx',
    ['wrangler', 'd1', 'execute', 'project-studio-design', '--local', '--yes', '--json', ...args],
    { cwd: root, encoding: 'utf8', shell: true },
  )
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `wrangler failed: ${args.join(' ')}`)
  }
  return result.stdout
}

function rows(output) {
  const start = output.indexOf('[')
  if (start < 0) return []
  const parsed = JSON.parse(output.slice(start))
  const block = Array.isArray(parsed) ? parsed[0] : parsed
  return block?.results ?? block?.result ?? []
}

d1([
  '--command',
  `CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY, body TEXT);
   CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, token TEXT);
   CREATE TABLE IF NOT EXISTS conversations (id TEXT PRIMARY KEY, title TEXT);
   INSERT OR IGNORE INTO comments (id, body) VALUES (1, 'keep-me');
   INSERT OR IGNORE INTO sessions (id, token) VALUES ('s1', 'secret');
   INSERT OR IGNORE INTO conversations (id, title) VALUES ('c1', 'open');`,
])

d1(['--file', './migrations/0001_site_visits.sql'])

d1([
  '--command',
  `INSERT INTO site_visits (key, count, updated_at) VALUES ('total', 1, '2026-12-24T00:00:00.000Z')
   ON CONFLICT(key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at;
   INSERT INTO site_visits (key, count, updated_at) VALUES ('path:/', 1, '2026-12-24T00:00:00.000Z')
   ON CONFLICT(key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at;`,
])

const tables = rows(d1(['--command', "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name"]))
const names = tables.map((row) => row.name)
const comment = rows(d1(['--command', 'SELECT body FROM comments WHERE id = 1']))
const session = rows(d1(['--command', "SELECT token FROM sessions WHERE id = 's1'"]))
const visits = rows(d1(['--command', "SELECT key, count FROM site_visits ORDER BY key"]))

const required = ['comments', 'conversations', 'sessions', 'site_visits', 'site_visits_throttle']
for (const name of required) {
  if (!names.includes(name)) throw new Error(`Missing table: ${name}`)
}

if (comment[0]?.body !== 'keep-me') throw new Error('comments row was changed')
if (session[0]?.token !== 'secret') throw new Error('sessions row was changed')

const total = visits.find((row) => row.key === 'total')
const home = visits.find((row) => row.key === 'path:/')
if (!total || total.count < 1) throw new Error('site_visits total was not written')
if (!home || home.count < 1) throw new Error('site_visits path:/ was not written')

console.log(JSON.stringify({ ok: true, tables: names, visits, comments: comment, mode: 'local' }, null, 2))
