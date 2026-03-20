import React from 'react';

const PRIORITY_CONFIG = {
  High:   { color: '#dc2626', bg: '#fee2e2', icon: '🔴' },
  Medium: { color: '#d97706', bg: '#fef3c7', icon: '🟡' },
  Low:    { color: '#16a34a', bg: '#dcfce7', icon: '🟢' },
};

const STATUS_CONFIG = {
  Pending:       { color: '#d97706', bg: '#fef3c7', next: 'Mark In Progress' },
  'In Progress': { color: '#0284c7', bg: '#e0f2fe', next: 'Mark Completed' },
  Completed:     { color: '#16a34a', bg: '#dcfce7', next: 'Mark Pending' },
};

function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function isOverdue(dueDate, status) {
  if (!dueDate || status === 'Completed') return false;
  return new Date(dueDate) < new Date();
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const p = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.Medium;
  const s = STATUS_CONFIG[task.status]     || STATUS_CONFIG.Pending;
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className={`task-card ${task.status === 'Completed' ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}>
      <div className="card-header">
        <div className="card-badges">
          <span className="priority-badge" style={{ color: p.color, background: p.bg }}>
            {p.icon} {task.priority}
          </span>
          <span className="status-badge" style={{ color: s.color, background: s.bg }}>
            {task.status}
          </span>
          {task.category && (
            <span className="category-badge">{task.category}</span>
          )}
        </div>
        <div className="card-actions">
          <button className="icon-btn edit-btn"  onClick={() => onEdit(task)}    title="Edit">✏️</button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete">🗑️</button>
        </div>
      </div>

      <h3 className={`task-title ${task.status === 'Completed' ? 'strikethrough' : ''}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      <div className="card-meta">
        {task.dueDate && (
          <span className={`due-date ${overdue ? 'overdue-text' : ''}`}>
            📅 {overdue ? 'Overdue: ' : 'Due: '}{formatDate(task.dueDate)}
          </span>
        )}
        <span className="created-date">
          Created: {formatDate(task.createdAt)}
        </span>
      </div>

      <button
        className="toggle-btn"
        style={{ background: s.bg, color: s.color }}
        onClick={() => onToggle(task.id)}
      >
        {s.next} →
      </button>
    </div>
  );
}

export default TaskCard;
