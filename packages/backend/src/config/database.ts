import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../chatbot.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS bot_responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    keywords TEXT NOT NULL, 
    response TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    role TEXT CHECK(role IN ('user', 'bot')) NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

export default db;