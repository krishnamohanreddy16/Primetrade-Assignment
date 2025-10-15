// src/middleware/authenticate.js
import pkg from 'jsonwebtoken';
const { verify } = pkg;     // in authController.js
;
import { config } from 'dotenv';
config();

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).send('Invalid JWT Token');

  verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) return res.status(401).send('Invalid JWT Token');
    req.user = payload; // payload should contain email and role
    next();
  });
};
