-- Public visit counter. Isolated tables only.

CREATE TABLE IF NOT EXISTS site_visits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS site_visits_throttle (
  token TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  window_start INTEGER NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS site_visits_throttle_window
  ON site_visits_throttle (window_start);
