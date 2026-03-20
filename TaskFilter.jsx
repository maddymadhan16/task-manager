import React from 'react';

function TaskFilter({ filter, setFilter, priority, setPriority, search, setSearch }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-group">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <select
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option value="all">All Priorities</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>
    </div>
  );
}

export default TaskFilter;
