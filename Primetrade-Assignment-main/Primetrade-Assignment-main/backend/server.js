// server.js (or index.js at project root)
import { config } from 'dotenv';
config({ path: './.env' });

import express from 'express';
import cors from 'cors';
import { initializeDB } from './src/config/db.js';
import { createUserTable } from './src/models/UserModel.js';
import { createTaskTable } from './src/models/TaskModel.js';
import authRoutes from './src/routes/authRoutes.js';
import taskRoutes from './src/routes/taskRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Backend API is running 🚀'));

// mount routes
app.use('/v1/auth', authRoutes);
app.use('/v1/tasks', taskRoutes);

const startServer = async () => {
  try {
    await initializeDB();
    await createUserTable();
    await createTaskTable();

    const PORT = process.env.PORT || 3001;
    console.log('JWT_SECRET:', process.env.JWT_SECRET ? '[set]' : '[NOT SET]');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

startServer();
