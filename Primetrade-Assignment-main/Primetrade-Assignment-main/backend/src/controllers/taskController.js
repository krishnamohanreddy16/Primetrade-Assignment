// src/controllers/taskController.js
import { getDB } from '../config/db.js';

// GET /v1/tasks
export const getTasks = async (req, res) => {
  try {
    const db = getDB();
    const tasks = await db.all(`SELECT id, title, created_by, created_at FROM task ORDER BY id DESC`);
    // return consistent id field and title
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// POST /v1/tasks/add
export const addTask = async (req, res) => {
  try {
    const db = getDB();
    const { title } = req.body;
    if (!title || !title.trim()) return res.status(400).send('Title is required');

    const created_by = req.user?.email || null;
    const result = await db.run(
      `INSERT INTO task (title, created_by) VALUES (?, ?)`,
      [title.trim(), created_by]
    );

    const inserted = await db.get(`SELECT id, title, created_by, created_at FROM task WHERE id = ?`, [result.lastID]);
    res.status(201).json(inserted);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

// DELETE /v1/tasks/:id
export const deleteTask = async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    if (!id) return res.status(400).send('Task id required');

    const task = await db.get(`SELECT * FROM task WHERE id = ?`, [id]);
    if (!task) return res.status(404).send('Task not found');

    // Allow delete if user is Admin OR is the creator
    const userRole = req.user?.role;
    const userEmail = req.user?.email;
    if (userRole !== 'Admin' && task.created_by !== userEmail) {
      return res.status(403).send('Not allowed to delete this task');
    }

    await db.run(`DELETE FROM task WHERE id = ?`, [id]);
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
