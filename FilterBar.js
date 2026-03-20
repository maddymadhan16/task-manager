import React from 'react';

function FilterBar({
  statuses, priorities, categories,
  filterStatus, filterPriority, filterCategory,
  searchQuery, sortBy,
  onStatusChange, onPriorityChange, onCategoryChange,
  onSearchChange, onSortChange
}) {
  return (
    <div className="filter-section">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button className="clear-btn" onClick={() => onSearchChange('')}>✕</button>
        )}
      </div>
      <div className="filters-row">
        <select value={filterStatus} onChange={e => onStatusChange(e.target.value)}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filterPriority} onChange={e => onPriorityChange(e.target.value)}>
          {priorities.map(p => <option key={p}>{p}</option>)}
        </select>
        <select value={filterCategory} onChange={e => onCategoryChange(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={e => onSortChange(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="priority">By Priority</option>
          <option value="dueDate">By Due Date</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
