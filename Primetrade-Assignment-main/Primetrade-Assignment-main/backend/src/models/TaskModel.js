// src/models/TaskModel.js
import { getDB } from '../config/db.js';

export const createTaskTable = async () => {
  const db = getDB();
  await db.run(`
    CREATE TABLE IF NOT EXISTS task (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      created_by TEXT,            -- store creator's email
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
};
