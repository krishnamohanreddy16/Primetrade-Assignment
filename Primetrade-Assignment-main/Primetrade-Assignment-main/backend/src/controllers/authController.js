// src/controllers/authController.js
import bcrypt from 'bcryptjs';
import pkg from 'jsonwebtoken';
const { sign } = pkg;     // in authController.js
import { getDB } from '../config/db.js';
import { config } from 'dotenv';
config();

export const register = async (req, res) => {
  try {
    const db = getDB();
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) return res.status(400).send('Missing fields');

    const existingUser = await db.get(`SELECT * FROM user WHERE email = ?`, [email]);
    if (existingUser) return res.status(400).send('User already exists');

    if (password.length < 6) return res.status(400).send('Password too short');

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.run(
      `INSERT INTO user (name, email, password, role) VALUES (?, ?, ?, ?)`,
      [name, email, hashedPassword, role || 'User']
    );

    const token = sign({ email, role: role || 'User' }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    });

    res.status(201).send({ token });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server Error');
  }
};

export const login = async (req, res) => {
  try {
    const db = getDB();
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).send('Missing fields');

    const user = await db.get(`SELECT * FROM user WHERE email = ?`, [email]);
    if (!user) return res.status(400).send('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send('Invalid credentials');

    const token = sign({ email: user.email, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    });

    res.send({ token });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server Error');
  }
};
