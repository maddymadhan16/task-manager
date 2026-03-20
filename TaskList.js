import React from 'react';
import TaskCard from './TaskCard';

function TaskList({ tasks, onToggle, onEdit, onDelete, totalTasks }) {
  if (totalTasks === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No tasks yet</h3>
        <p>Click "+ New Task" to get started</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No matching tasks</h3>
        <p>Try adjusting your filters or search query</p>
      </div>
    );
  }

  return (
    <div className="task-list-section">
      <p className="result-count">{tasks.length} task{tasks.length !== 1 ? 's' : ''} found</p>
      <div className="task-grid">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;
