import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Moon, Sun, ChevronRight, ChevronDown, User, Bell, Lock } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [expandedTab, setExpandedTab] = useState(null);
  const [isPrivate, setIsPrivate] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);

  const toggleTab = (tab) => {
    if (expandedTab === tab) {
      setExpandedTab(null);
    } else {
      setExpandedTab(tab);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-section">
        <h3 className="settings-title">Display & Appearance</h3>
        
        <div className="settings-item" onClick={toggleTheme}>
          <div className="settings-item-left">
            {theme === 'light' ? <Sun size={24} /> : <Moon size={24} />}
            <div className="settings-item-text">
              <span className="settings-item-title">Theme</span>
              <span className="settings-item-desc">Currently using {theme} mode</span>
            </div>
          </div>
          <button className="theme-toggle-btn">
            Switch to {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-title">Account Settings</h3>
        
        {/* Tab 1 */}
        <div className="settings-accordion">
          <div className="settings-item" onClick={() => toggleTab('account')}>
            <div className="settings-item-left">
              <User size={24} />
              <span className="settings-item-title">Account Information</span>
            </div>
            {expandedTab === 'account' ? <ChevronDown size={20} color="var(--text-secondary)" /> : <ChevronRight size={20} color="var(--text-secondary)" />}
          </div>
          {expandedTab === 'account' && (
            <div className="settings-expanded-content">
              <p>Manage your account details and information.</p>
              <div className="input-group">
                <label>Username</label>
                <input type="text" defaultValue="@johndoe" />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input type="email" defaultValue="john@example.com" />
              </div>
              <button className="save-btn">Save Changes</button>
            </div>
          )}
        </div>
        
        {/* Tab 2 */}
        <div className="settings-accordion">
          <div className="settings-item" onClick={() => toggleTab('privacy')}>
            <div className="settings-item-left">
              <Lock size={24} />
              <span className="settings-item-title">Privacy and Safety</span>
            </div>
            {expandedTab === 'privacy' ? <ChevronDown size={20} color="var(--text-secondary)" /> : <ChevronRight size={20} color="var(--text-secondary)" />}
          </div>
          {expandedTab === 'privacy' && (
            <div className="settings-expanded-content">
              <div className="toggle-group">
                <div className="toggle-label">
                  <span className="toggle-title">Private Account</span>
                  <span className="toggle-desc">When your account is private, only people you approve can see your photos and videos.</span>
                </div>
                <div className="toggle-switch" onClick={() => setIsPrivate(!isPrivate)}>
                  <div className={`toggle-knob ${isPrivate ? 'active' : ''}`}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tab 3 */}
        <div className="settings-accordion">
          <div className="settings-item" onClick={() => toggleTab('notifications')}>
            <div className="settings-item-left">
              <Bell size={24} />
              <span className="settings-item-title">Notifications</span>
            </div>
            {expandedTab === 'notifications' ? <ChevronDown size={20} color="var(--text-secondary)" /> : <ChevronRight size={20} color="var(--text-secondary)" />}
          </div>
          {expandedTab === 'notifications' && (
            <div className="settings-expanded-content">
              <div className="toggle-group">
                <div className="toggle-label">
                  <span className="toggle-title">Push Notifications</span>
                  <span className="toggle-desc">Receive push notifications for likes, comments, and messages.</span>
                </div>
                <div className="toggle-switch" onClick={() => setPushNotifs(!pushNotifs)}>
                  <div className={`toggle-knob ${pushNotifs ? 'active' : ''}`}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
