import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo">PlayZone</div>
        <nav>
          <NavLink to="/" end className="sidebar-link">Home</NavLink>
          <NavLink to="/search" className="sidebar-link">Search</NavLink>
          <NavLink to="/statistics" className="sidebar-link">Statistics</NavLink>
          <NavLink to="/albums" className="sidebar-link">Albums</NavLink>
          <NavLink to="/contact" className="sidebar-link">Contact Us</NavLink>
        </nav>
      </div>
      <div className="sidebar-bottom">
        <NavLink to="/settings" className="sidebar-link">⚙️ Settings</NavLink>
        <button className="sidebar-link logout-btn" onClick={() => navigate('/')}>🚪 Logout</button>
      </div>
    </aside>
  );
}

export default Sidebar; 