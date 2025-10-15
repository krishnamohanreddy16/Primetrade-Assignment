// src/config/db.js
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { join } from 'path';
import { config } from 'dotenv';
config();

const dbPath = join(process.cwd(), 'src', process.env.DATABASE_FILE || 'database/primetrade.db');

let db;

export const initializeDB = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    console.log('✅ Database connected at', dbPath);
  } catch (error) {
    console.error('❌ DB Connection Error:', error.message);
    throw error;
  }
};

export const getDB = () => {
  if (!db) throw new Error('Database not initialized. Call initializeDB first.');
  return db;
};
