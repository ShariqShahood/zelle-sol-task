import { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = ({ onLogout, toggleSidebar, isMobile }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    setShowDropdown(false);
    onLogout();
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        {isMobile && (
          <button className="menu-toggle" onClick={toggleSidebar}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 12H21" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 6H21" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 18H21" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <div className="logo">∞</div>
        <h2 className="navbar-title">Dashboard</h2>
      </div>
      
      <div className="navbar-right">
        <div className="welcome-message">
          <span className="welcome-icon">👋</span>
          <span className="welcome-text">Welcome back, <b>Admin</b></span>
        </div>
        
        <div className="profile-section">
          <div 
            className="profile-container"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="profile-avatar">
              A
            </div>
            <div className="profile-info">
              <span className="profile-name">Admin</span>
              <span className="profile-role">Administrator</span>
            </div>
            <svg 
              className={`dropdown-arrow ${showDropdown ? 'rotated' : ''}`} 
              viewBox="0 0 24 24" 
              fill="none"
            >
              <path d="M6 9L12 15L18 9" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          {showDropdown && (
            <div className="profile-dropdown">
              <div className="dropdown-item">
                <svg className="dropdown-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>My Profile</span>
              </div>
              <div className="dropdown-item">
                <svg className="dropdown-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M12 15V17M12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12C15 13.6569 13.6569 15 12 15Z" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19.4 15C20.1746 13.8791 20.5565 12.5119 20.4762 11.1302C20.3958 9.74857 19.8589 8.43862 18.9628 7.42667C18.0667 6.41471 16.8673 5.76453 15.5741 5.58679C14.2809 5.40906 12.9748 5.71395 11.88 6.44707M4.6 15C3.82539 13.8791 3.44347 12.5119 3.52381 11.1302C3.60415 9.74857 4.14107 8.43862 5.03717 7.42667C5.93327 6.41471 7.13266 5.76453 8.42586 5.58679C9.71906 5.40906 11.0252 5.71395 12.12 6.44707M4.6 15L2 15M19.4 15L22 15" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Settings</span>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item logout-item" onClick={handleLogout}>
                <svg className="dropdown-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 17L21 12L16 7" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12H9" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
