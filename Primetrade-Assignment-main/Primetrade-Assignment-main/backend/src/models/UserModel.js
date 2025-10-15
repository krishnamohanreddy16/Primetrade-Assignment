// src/models/UserModel.js
import { getDB } from '../config/db.js';

export const createUserTable = async () => {
  const db = getDB();
  await db.run(`
    CREATE TABLE IF NOT EXISTS user (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'User'
    );
  `);
};
