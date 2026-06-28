import { useState } from 'react';
import './App.css';
import SleepScreen from './screens/SleepScreen';
import ShopScreen from './screens/ShopScreen';
import SettingsScreen from './screens/SettingsScreen';

function App() {
  // State to handle drawer open/close
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // State to track which screen is currently active
  const [activeScreen, setActiveScreen] = useState('home'); 
  
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const statusColors = ['#C4ECC8', '#C4ECC8', '#C4ECC8', '#C4ECC8', '#FFD1D1', '#B5B3B4', '#B5B3B4'];

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const navigateTo = (screen) => {
    setActiveScreen(screen);
    setIsDrawerOpen(false); // Close drawer after clicking a link
  };

  // Extract the home screen content into a variable to keep the return statement clean
  const renderHomeScreen = () => (
    <div className="scroll-content">
      
      {/* Sleep Banner */}
      <div className="banner-container">
        <button className="close-button">×</button>
        <p className="banner-text">
          You have slept <span className="bold-text">09:30</span> that is<br />
          above your <span className="underline-text">recommendation</span>
        </p>
      </div>

      <h2 className="section-title">Your Sleep Calendar</h2>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="card-header">
            <span className="icon-placeholder">🌙</span>
            <span className="dots">⋮</span>
          </div>
          <h3 className="card-title">Night Points</h3>
          <p className="card-subtitle-info">+2450</p>
        </div>

        <div className="stat-card">
          <div className="card-header">
            <span className="icon-placeholder">♻️</span>
            <span className="dots">⋮</span>
          </div>
          <h3 className="card-title">Recycled</h3>
          <p className="card-subtitle-info">16 Bottles</p>
        </div>
      </div>

      {/* Night Kefir Tracker */}
      <div className="tracker-card">
        <h3 className="tracker-title">Night Kefir Tracker</h3>
        <div className="days-row">
          {days.map((day, index) => (
            <div key={index} className="day-container">
              <div 
                className="circle" 
                style={{ backgroundColor: statusColors[index] }}
              ></div>
              <span className="day-text">{day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <span className="search-icon">🔍</span>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Find nearby RVM"
        />
      </div>

    </div>
  );

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        
        {/* --- HEADER --- */}
        <header className="app-header">
          <button className="menu-button" onClick={toggleDrawer}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="header-profile-pic"></div>
        </header>

        {/* --- DRAWER OVERLAY (Closes drawer when clicking outside) --- */}
        {isDrawerOpen && <div className="drawer-overlay" onClick={toggleDrawer}></div>}

        {/* --- SIDE DRAWER --- */}
        <div className={`drawer ${isDrawerOpen ? 'open' : ''}`}>
          <div className="drawer-profile-container">
            <div className="drawer-profile-pic"></div>
            <h3 className="drawer-username">Berkan</h3>
          </div>
          
          <nav className="drawer-nav">
            {/* Added onClick handlers for navigation */}
            <button className="drawer-btn" onClick={() => navigateTo('home')}>Home</button>
            <button className="drawer-btn" onClick={() => navigateTo('sleep')}>Sleep</button>
            <button className="drawer-btn" onClick={() => navigateTo('shop')}>Shop</button>            
            <button className="drawer-btn" onClick={() => navigateTo('settings')}>Settings</button>
            <button className="drawer-btn logout">Log Out</button>
          </nav>
        </div>

        {/* --- DYNAMIC MAIN CONTENT --- */}
        {/* Render Home Screen if activeScreen is 'home', otherwise render SleepScreen */}
        {activeScreen === 'home' && renderHomeScreen()}
        {activeScreen === 'sleep' && <SleepScreen />}
        {activeScreen === 'shop' && <ShopScreen />}
        {activeScreen === 'settings' && <SettingsScreen/>}

        {/* --- BOTTOM NAV & SCAN BUTTON --- */}
        <div className="bottom-nav-area">
          <button className="scan-button">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#222026" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 8V5h3M16 5h3v3M5 16v3h3M16 19h3v-3" />
              <rect x="8" y="9" width="8" height="6" rx="3" fill="#222026" />
              <line x1="4" y1="12" x2="20" y2="12" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;