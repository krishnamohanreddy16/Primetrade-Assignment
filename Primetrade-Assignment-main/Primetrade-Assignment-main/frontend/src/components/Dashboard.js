// src/pages/Dashboard.js
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks'); // GET /v1/tasks
      setTasks(res.data || []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      alert('Failed to fetch tasks');
    }
  };

  // Add a new task
  const addTask = async () => {
    if (!newTask.trim()) return alert('Please enter a task!');
    try {
      const res = await api.post('/tasks/add', { title: newTask }); // POST /v1/tasks/add
      setNewTask('');
      // append instead of refetch
      setTasks(prev => [res.data, ...prev]);
    } catch (err) {
      console.error('Error adding task:', err);
      alert(err.response?.data || 'Error adding task');
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`); // DELETE /v1/tasks/:id
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error('Error deleting task:', err);
      alert(err.response?.data || 'Error deleting task');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h2>Dashboard</h2>
        <p>Manage your tasks efficiently!</p>

        <div className="task-input-section">
          <input
            type="text"
            placeholder="Enter new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-section">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div key={task.id} className="task-card">
                <div>
                  <div className="task-title">{task.title}</div>
                  <small style={{ color: '#777' }}>{task.created_by ? `By: ${task.created_by}` : ''}</small>
                </div>
                <div>
                  <button
                    style={{ marginLeft: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '6px 10px', borderRadius: 6 }}
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#666' }}>No tasks found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
