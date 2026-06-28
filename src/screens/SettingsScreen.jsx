import React, { useState } from 'react';
import '../App.css';

export default function SettingsScreen() {
  // States for toggle switches
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="settings-screen-container">
      
      {/* Profile Card */}
      <div className="settings-profile-card">
        <div className="settings-avatar"></div>
        <div className="settings-user-info">
          <h3 className="settings-name">Berkan</h3>
          <span className="settings-email">berkan@example.com</span>
        </div>
        <button className="settings-edit-btn">Edit</button>
      </div>

      {/* Preferences Group */}
      <div className="settings-group">
        <span className="settings-group-title">Preferences</span>
        
        <div className="settings-item">
          <span className="settings-item-label">Push Notifications</span>
          <div 
            className={`toggle-switch ${notifications ? 'on' : 'off'}`}
            onClick={() => setNotifications(!notifications)}
          >
            <div className="toggle-knob"></div>
          </div>
        </div>

        <div className="settings-item">
          <span className="settings-item-label">Dark Mode</span>
          <div 
            className={`toggle-switch ${darkMode ? 'on' : 'off'}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            <div className="toggle-knob"></div>
          </div>
        </div>
      </div>

      {/* Support Group */}
      <div className="settings-group">
        <span className="settings-group-title">Support</span>
        
        <div className="settings-item clickable">
          <span className="settings-item-label">Help Center</span>
          <span className="settings-chevron">›</span>
        </div>
        
        <div className="settings-item clickable">
          <span className="settings-item-label">Terms of Service</span>
          <span className="settings-chevron">›</span>
        </div>
      </div>

    </div>
  );
}