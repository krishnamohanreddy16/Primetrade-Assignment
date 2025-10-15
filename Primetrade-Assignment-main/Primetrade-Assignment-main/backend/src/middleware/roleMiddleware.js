// src/middleware/authorize.js

export const authorize = (roles = []) => {
  // roles can be a single role string or array
  if (typeof roles === 'string') roles = [roles];

  return (req, res, next) => {
    const userRole = (req.user && req.user.role) || 'User';
    if (roles.length && !roles.includes(userRole)) {
      return res.status(403).send('Access Denied');
    }
    next();
  };
};
