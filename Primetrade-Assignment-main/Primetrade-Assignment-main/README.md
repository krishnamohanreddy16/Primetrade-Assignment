# 🧠 PrimeTrade Assignment  
### Full-Stack Application — Node.js (Backend) + React.js (Frontend)

This project is developed as part of the **Frontend Developer Task** for **PrimeTrade**.  
It demonstrates **secure REST API development** using Node.js and SQLite, along with a **React.js frontend** that interacts with these APIs.

---

## 🚀 Features

### 🔒 Authentication
- User **Registration** and **Login** using **JWT (JSON Web Tokens)**.
- Passwords securely hashed using **bcryptjs**.
- Token-based authentication middleware for protected routes.

### 🧩 Role-Based Access
- Supports **User** and **Admin** roles.
- Only **Admins** or task owners can delete tasks.

### 🗄️ Task Management (CRUD)
- Create, Read, and Delete tasks.
- Each task is linked to its creator’s email.
- SQLite database for persistent storage.

### ⚙️ Tech Stack
**Backend**: Node.js, Express.js, SQLite, JWT, bcryptjs  
**Frontend**: React.js, Axios, React Router DOM  
**Database**: SQLite  
**Versioning**: `/v1` routes (e.g., `/v1/tasks`, `/v1/auth`)  

---

## 🏗️ Project Structure

Primetrade-Assignment/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ │ └── db.js
│ │ ├── controllers/
│ │ │ ├── authController.js
│ │ │ └── taskController.js
│ │ ├── middleware/
│ │ │ ├── authenticate.js
│ │ │ └── authorize.js
│ │ ├── models/
│ │ │ ├── UserModel.js
│ │ │ └── TaskModel.js
│ │ ├── routes/
│ │ │ ├── authRoutes.js
│ │ │ └── taskRoutes.js
│ │ └── ...
│ ├── .env
│ ├── package.json
│ └── server.js
│
└── frontend/
├── src/
│ ├── components/
│ │ ├── Login.js
│ │ ├── Register.js
│ ├── pages/
│ │ ├── Dashboard.js
│ │ ├── Home.js
│ ├── services/
│ │ └── api.js
│ ├── App.js
│ └── index.js
├── package.json
└── public/

---

## ⚙️ Backend Setup

### 1️⃣ Navigate to backend folder
```bash
cd backend
### 2️⃣ Install dependencies
npm install
### 3️⃣ Create a .env file
PORT=3001
JWT_SECRET=ChanduRoyal
JWT_EXPIRES_IN=1h
DATABASE_FILE=database/primetrade.db
### 4️⃣ Start the backend server
node server.js
### You should see:
✅ Database connected
Server running on port 3001


🖥️ Frontend Setup
1️⃣ Navigate to frontend folder
cd frontend
2️⃣ Install dependencies
npm install
3️⃣ Start the React app
npm start
4️⃣ Open in browser
Go to 👉 http://localhost:3000

🔗 Frontend Features

Register a new user account.

Login with credentials and save JWT token in localStorage.

Add, view, and delete tasks on the dashboard.

Delete only your own tasks (or all, if Admin).

🧑‍💻 Developer

Name: T.Chaitanya
Role:  B.Tech Graduate in Artificial Intelligence & Data Science 
Skills: Python, Java, React.js, Node.js, SQL
Email: chaitanyanaidu1930@gmail.com