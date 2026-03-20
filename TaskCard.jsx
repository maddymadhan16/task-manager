import React from 'react';

const priorityConfig = {
  high:   { label: 'High',   color: '#dc2626', bg: '#fee2e2', dot: '🔴' },
  medium: { label: 'Medium', color: '#d97706', bg: '#fef3c7', dot: '🟡' },
  low:    { label: 'Low',    color: '#16a34a', bg: '#dcfce7', dot: '🟢' },
};

const categoryIcons = {
  Work: '💼', Personal: '👤', Study: '📚', Health: '🏃', Other: '📌',
};

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const p       = priorityConfig[task.priority] || priorityConfig.medium;
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>

      <div className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          id={`task-${task.id}`}
        />
      </div>

      <div className="task-body">
        <div className="task-top">
          <label htmlFor={`task-${task.id}`} className="task-title">
            {task.title}
          </label>
          <div className="task-badges">
            <span className="cat-badge">
              {categoryIcons[task.category] || '📌'} {task.category}
            </span>
            <span className="priority-badge" style={{ background: p.bg, color: p.color }}>
              {p.dot} {p.label}
            </span>
          </div>
        </div>

        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        <div className="task-meta">
          {task.dueDate && (
            <span className={`due-date ${isOverdue ? 'due-overdue' : ''}`}>
              📅 {isOverdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
            </span>
          )}
          <span className="created-at">
            Added {new Date(task.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button className="action-btn edit-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
        <button className="action-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete">🗑️</button>
      </div>

    </div>
  );
}

export default TaskCard;
