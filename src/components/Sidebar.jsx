import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, MessageSquare, User, Settings, LogOut, Infinity } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navItems = [
    { path: '/', name: 'Home', icon: <Home size={28} /> },
    { path: '/explore', name: 'Explore', icon: <Compass size={28} /> },
    { path: '/messages', name: 'Messages', icon: <MessageSquare size={28} /> },
    { path: '/profile', name: 'Profile', icon: <User size={28} /> },
    { path: '/settings', name: 'Settings', icon: <Settings size={28} /> },
  ];

  return (
    <>
      <aside className={`sidebar-container ${!isOpen ? 'closed' : ''}`}>
        <div className="sidebar-content">
          <div className="logo-container">
            <div className="logo-icon"><Infinity size={28} /></div>
            <h1 className="logo-text">Infinity</h1>
          </div>

          <nav className="nav-menu">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  if (window.innerWidth <= 768) {
                    toggleSidebar(false);
                  }
                }}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="logout-container">
            <button className="nav-item logout-btn">
              <span className="nav-icon"><LogOut size={28} /></span>
              <span className="nav-text">Logout</span>
            </button>
          </div>
        </div>
      </aside>
      
      {/* Overlay for mobile ONLY */}
      {isOpen && <div className="sidebar-overlay" onClick={() => toggleSidebar(false)}></div>}
    </>
  );
};

export default Sidebar;
