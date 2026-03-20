import React from 'react';

function SummaryBar({ tasks, onClearCompleted }) {
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active    = total - completed;
  const overdue   = tasks.filter(t => {
    if (!t.dueDate || t.completed) return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="summary-bar">
      <div className="summary-cards">
        <div className="sum-card sum-total">
          <span className="sum-num">{total}</span>
          <span className="sum-label">Total</span>
        </div>
        <div className="sum-card sum-active">
          <span className="sum-num">{active}</span>
          <span className="sum-label">Active</span>
        </div>
        <div className="sum-card sum-done">
          <span className="sum-num">{completed}</span>
          <span className="sum-label">Completed</span>
        </div>
        <div className="sum-card sum-overdue">
          <span className="sum-num">{overdue}</span>
          <span className="sum-label">Overdue</span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>Progress</span>
          <span>{percent}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: percent + '%' }}></div>
        </div>
      </div>

      {completed > 0 && (
        <button className="btn-clear" onClick={onClearCompleted}>
          🗑️ Clear {completed} completed
        </button>
      )}
    </div>
  );
}

export default SummaryBar;
