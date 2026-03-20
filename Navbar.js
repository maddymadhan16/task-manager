import React from 'react';

function Navbar({ onAdd, darkMode, toggleDark }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">✅</span>
        <span>TaskManager</span>
      </div>
      <div className="nav-actions">
        <button className="btn-icon" onClick={toggleDark} title="Toggle dark mode">
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className="btn-primary" onClick={onAdd}>
          + New Task
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
