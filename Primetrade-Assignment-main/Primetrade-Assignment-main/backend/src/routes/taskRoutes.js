// src/routes/taskRoutes.js
import { Router } from 'express';
import { getTasks, addTask, deleteTask } from '../controllers/taskController.js';
import { authenticateToken } from '../middleware/authenticate.js';

const router = Router();

// Public read (optional): keep it protected if you want only logged users to view tasks
router.get('/', getTasks);

// Add task (protected)
router.post('/add', authenticateToken, addTask);

// Delete (protected) - permission checked in controller
router.delete('/:id', authenticateToken, deleteTask);

export default router;
