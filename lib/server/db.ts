import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
const stores = new Map<string, DatabaseSync>();
export function dataDirectory(): string {
  const directory = resolve(process.env.MINECRAFT_DATA_DIR || join(process.cwd(), ".data"));
  mkdirSync(join(directory, "videos"), { recursive: true });
  return directory;
}
export function database(): DatabaseSync {
  const directory = dataDirectory();
  const existing = stores.get(directory);
  if (existing) return existing;
  const db = new DatabaseSync(join(directory, "minecraft-mod.sqlite"));
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      displayName TEXT NOT NULL, passwordHash TEXT NOT NULL,
      bio TEXT NOT NULL DEFAULT '', accent TEXT NOT NULL DEFAULT '#7ebd42',
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','admin')), createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      hash TEXT PRIMARY KEY, userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expiresAt INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS videos (
      id TEXT PRIMARY KEY, userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL, description TEXT NOT NULL, category TEXT NOT NULL,
      storageName TEXT NOT NULL UNIQUE, mime TEXT NOT NULL, size INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','published','rejected')),
      views INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY, videoId TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, body TEXT NOT NULL, createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS likes (
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      videoId TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE, PRIMARY KEY(userId,videoId)
    );
    CREATE TABLE IF NOT EXISTS saved_videos (
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      videoId TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE, PRIMARY KEY(userId,videoId)
    );
    CREATE TABLE IF NOT EXISTS favorite_mods (
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, slug TEXT NOT NULL, PRIMARY KEY(userId,slug)
    );
    CREATE TABLE IF NOT EXISTS subscriptions (
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      channelId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY(userId,channelId)
    );
    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY, videoId TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
      userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, reason TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','resolved')), createdAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS mod_settings (slug TEXT PRIMARY KEY, enabled INTEGER NOT NULL DEFAULT 1);
    CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY, attempts INTEGER NOT NULL, resetAt INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS video_views (
      videoId TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE, viewer TEXT NOT NULL, PRIMARY KEY(videoId,viewer)
    );
    CREATE INDEX IF NOT EXISTS videos_status_date ON videos(status,createdAt);
    CREATE INDEX IF NOT EXISTS comments_video ON comments(videoId,createdAt);
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expiresAt);
  `);
  stores.set(directory, db);
  return db;
}
export function closeDatabases(): void {
  for (const db of stores.values()) db.close();
  stores.clear();
}
