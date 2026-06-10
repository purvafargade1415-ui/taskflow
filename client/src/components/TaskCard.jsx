import React from 'react';

const priorityColors = {
  todo: '#0052cc',
  inprogress: '#ff8b00',
  done: '#00875a'
};

function TaskCard({ task, onDelete, onMove }) {
  return (
    <div style={styles.card}>
      <div style={styles.topBar}>
        <span style={{ ...styles.statusDot, background: priorityColors[task.status] }} />
        <button style={styles.deleteBtn} onClick={() => onDelete(task._id)}>✕</button>
      </div>
      <p style={styles.title}>{task.title}</p>
      {task.description && <p style={styles.desc}>{task.description}</p>}
      <div style={styles.footer}>
        <div style={styles.actions}>
          {task.status !== 'todo' && (
            <button style={styles.moveBtn} onClick={() => onMove(task._id, getPrev(task.status))}>
              ← Back
            </button>
          )}
          {task.status !== 'done' && (
            <button style={{ ...styles.moveBtn, ...styles.moveBtnPrimary }} onClick={() => onMove(task._id, getNext(task.status))}>
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function getNext(status) {
  if (status === 'todo') return 'inprogress';
  if (status === 'inprogress') return 'done';
}

function getPrev(status) {
  if (status === 'done') return 'inprogress';
  if (status === 'inprogress') return 'todo';
}

const styles = {
  card: {
    background: '#fff',
    border: '1px solid #ebecf0',
    borderRadius: '8px',
    padding: '14px',
    marginBottom: '10px',
    boxShadow: '0 1px 4px rgba(9,30,66,0.08)',
    transition: 'box-shadow 0.2s ease'
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  title: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#172b4d',
    marginBottom: '4px',
    lineHeight: '1.4'
  },
  desc: {
    fontSize: '12px',
    color: '#5e6c84',
    marginBottom: '10px',
    lineHeight: '1.5'
  },
  footer: {
    marginTop: '10px',
    borderTop: '1px solid #f4f5f7',
    paddingTop: '10px'
  },
  actions: {
    display: 'flex',
    gap: '6px'
  },
  moveBtn: {
    padding: '4px 10px',
    border: '1px solid #dfe1e6',
    borderRadius: '4px',
    background: '#f4f5f7',
    color: '#5e6c84',
    fontSize: '12px',
    fontWeight: '500'
  },
  moveBtnPrimary: {
    background: '#e9f2ff',
    color: '#0052cc',
    border: '1px solid #b3d4ff'
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#b3bac5',
    fontSize: '12px',
    padding: '2px 4px',
    borderRadius: '4px'
  }
};

export default TaskCard;