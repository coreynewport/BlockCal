import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'blockcal.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    start_date TEXT NOT NULL,
    start_hour REAL NOT NULL,
    start_timezone TEXT NOT NULL,
    end_date TEXT NOT NULL,
    end_hour REAL NOT NULL,
    end_timezone TEXT NOT NULL,
    color TEXT NOT NULL
  )
`);

export default db;
