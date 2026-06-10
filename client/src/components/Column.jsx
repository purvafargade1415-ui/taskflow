import React from 'react';
import TaskCard from './TaskCard';

const columnColors = {
  'To Do': { bg: '#e9f2ff', border: '#0052cc', text: '#0052cc' },
  'In Progress': { bg: '#fff7e6', border: '#ff8b00', text: '#ff8b00' },
  'Done': { bg: '#e3fcef', border: '#00875a', text: '#00875a' }
};

function Column({ title, tasks, onDelete, onMove }) {
  const color = columnColors[title];

  return (
    <div style={{ ...styles.column, borderTop: `3px solid ${color.border}` }}>
      <div style={styles.header}>
        <div style={{ ...styles.titleBadge, background: color.bg, color: color.text }}>
          {title}
        </div>
        <span style={styles.count}>{tasks.length}</span>
      </div>
      <div>
        {tasks.map(task => (
          <TaskCard key={task._id} task={task} onDelete={onDelete} onMove={onMove} />
        ))}
        {tasks.length === 0 && (
          <div style={styles.empty}>
            <p>No tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  column: {
    background: '#fff',
    borderRadius: '8px',
    padding: '16px',
    width: '320px',
    minHeight: '500px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  titleBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '0.3px'
  },
  count: {
    background: '#f4f5f7',
    color: '#5e6c84',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '600'
  },
  empty: {
    textAlign: 'center',
    padding: '40px 0',
    color: '#b3bac5',
    fontSize: '13px'
  }
};

export default Column;