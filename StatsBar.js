import React from 'react';

function StatsBar({ stats }) {
  const items = [
    { label: 'Total Tasks',  value: stats.total,      color: '#6366f1', bg: '#ede9fe' },
    { label: 'Pending',      value: stats.pending,    color: '#d97706', bg: '#fef3c7' },
    { label: 'In Progress',  value: stats.inProgress, color: '#0284c7', bg: '#e0f2fe' },
    { label: 'Completed',    value: stats.completed,  color: '#16a34a', bg: '#dcfce7' },
  ];

  const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats-section">
      <div className="stats-grid">
        {items.map(item => (
          <div className="stat-card" key={item.label} style={{ borderTop: '3px solid ' + item.color }}>
            <span className="stat-value" style={{ color: item.color }}>{item.value}</span>
            <span className="stat-label">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="progress-wrap">
        <div className="progress-header">
          <span>Overall Progress</span>
          <span>{pct}% completed</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: pct + '%' }} />
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
