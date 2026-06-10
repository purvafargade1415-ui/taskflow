import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import Column from '../components/Column';
import { useNavigate } from 'react-router-dom';

function Board() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await API.post('/tasks', { title, description });
      setTasks([...tasks, res.data]);
      setTitle('');
      setDescription('');
      setShowForm(false);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleMove = async (id, newStatus) => {
    try {
      const res = await API.put(`/tasks/${id}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const todo = tasks.filter(t => t.status === 'todo');
  const inprogress = tasks.filter(t => t.status === 'inprogress');
  const done = tasks.filter(t => t.status === 'done');

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>T</span>
            <span style={styles.logoText}>TaskFlow</span>
          </div>
        </div>
        <div style={styles.navRight}>
          <div style={styles.avatar}>{user?.name?.charAt(0).toUpperCase()}</div>
          <span style={styles.username}>{user?.name}</span>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Main content */}
      <div style={styles.content}>
        {/* Page header */}
        <div style={styles.pageHeader}>
          <div>
            <h1 style={styles.pageTitle}>My Board</h1>
            <p style={styles.pageSubtitle}>{tasks.length} total tasks</p>
          </div>
          <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
            + Add Task
          </button>
        </div>

        {/* Add task form */}
        {showForm && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>New Task</h3>
            <form onSubmit={handleAdd}>
              <input
                style={styles.input}
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
              />
              <input
                style={styles.input}
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div style={styles.formActions}>
                <button style={styles.cancelBtn} type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button style={styles.submitBtn} type="submit">
                  Add Task
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Board columns */}
        <div style={styles.board}>
          <Column title="To Do" tasks={todo} onDelete={handleDelete} onMove={handleMove} />
          <Column title="In Progress" tasks={inprogress} onDelete={handleDelete} onMove={handleMove} />
          <Column title="Done" tasks={done} onDelete={handleDelete} onMove={handleMove} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f4f5f7'
  },
  navbar: {
    background: '#0052cc',
    padding: '0 24px',
    height: '56px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  logoIcon: {
    background: '#fff',
    color: '#0052cc',
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '16px'
  },
  logoText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: '18px',
    letterSpacing: '0.3px'
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: '#fff',
    color: '#0052cc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '14px'
  },
  username: {
    color: '#fff',
    fontSize: '14px'
  },
  logoutBtn: {
    background: 'rgba(255,255,255,0.15)',
    border: '1px solid rgba(255,255,255,0.3)',
    color: '#fff',
    padding: '6px 14px',
    borderRadius: '4px',
    fontSize: '13px'
  },
  content: {
    padding: '32px 24px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  pageTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#172b4d'
  },
  pageSubtitle: {
    fontSize: '13px',
    color: '#5e6c84',
    marginTop: '4px'
  },
  addBtn: {
    background: '#0052cc',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '500'
  },
  formCard: {
    background: '#fff',
    borderRadius: '8px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    maxWidth: '500px'
  },
  formTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#172b4d',
    marginBottom: '16px'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    marginBottom: '12px',
    borderRadius: '4px',
    border: '2px solid #dfe1e6',
    fontSize: '14px',
    display: 'block',
    color: '#172b4d'
  },
  formActions: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'flex-end',
    marginTop: '8px'
  },
  cancelBtn: {
    padding: '8px 16px',
    border: '1px solid #dfe1e6',
    borderRadius: '4px',
    background: '#fff',
    color: '#5e6c84',
    fontSize: '14px'
  },
  submitBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    background: '#0052cc',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '500'
  },
  board: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  }
};

export default Board;