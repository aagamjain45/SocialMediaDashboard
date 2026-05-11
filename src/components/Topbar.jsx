import React, { useContext, useState, useRef, useEffect } from 'react';
import { Moon, Sun, Menu, Bell } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { useLocation } from 'react-router-dom';
import { notificationsData } from '../data/dummy';
import './Topbar.css';

const Topbar = ({ toggleSidebar }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Home';
      case '/explore': return 'Explore';
      case '/messages': return 'Messages';
      case '/profile': return 'Profile';
      case '/settings': return 'Settings';
      default: return 'Home';
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn-small hamburger-btn" onClick={toggleSidebar}>
          <Menu size={24} color="var(--text-primary)" />
        </button>
        <h2 className="topbar-title">{getTitle()}</h2>
      </div>
      
      <div className="topbar-actions">
        <div className="notification-wrapper" ref={dropdownRef}>
          <button 
            className="icon-btn theme-toggle" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="dropdown-header">
                <h3>Notifications</h3>
              </div>
              <div className="dropdown-list">
                {notificationsData.map(notif => (
                  <div key={notif.id} className="dropdown-item">
                    <img src={notif.user.profilePic} alt="User" className="notif-avatar" />
                    <div className="notif-content">
                      <p><strong>{notif.user.username}</strong> {notif.type === 'follow' ? 'started following you' : `${notif.type}d ${notif.target}`}</p>
                      <span className="notif-time">{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button className="icon-btn theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Topbar;
