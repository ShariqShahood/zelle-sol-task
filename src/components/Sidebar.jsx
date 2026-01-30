import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = ({ isMobile, isSidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState(location.pathname.split('/')[1] || 'dashboard');
  
  const menuItems = [
    { name: 'dashboard', label: 'Home', icon: '🏠', path: '/' },
    { name: 'users', label: 'Users', icon: '👥', path: '/users' },
    { name: 'orders', label: 'Orders', icon: '📦', path: '/orders' },
    { name: 'settings', label: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  const handleMenuItemClick = (itemName, path) => {
    setActive(itemName);
    navigate(path);
    if (isMobile) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Mobile overlay when sidebar is open */}
      {isMobile && isSidebarOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
      
      <div className={`sidebar ${isMobile ? 'mobile-sidebar' : ''} ${isMobile && isSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div id="logo">∞</div>
          <h2 className="company-name">Zelle Solution</h2>
          {isMobile && (
            <button className="sidebar-close" onClick={toggleSidebar}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => (
              <li
                key={item.name}
                className={active === item.name ? 'active' : ''}
                onClick={() => handleMenuItemClick(item.name, item.path)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-text">{item.label}</span>
                {active === item.name && <span className="active-indicator"></span>}
              </li>
            ))}
          </ul>
        </nav>
        
        {/* <div className="sidebar-footer">
          <div className="help-section">
            <div className="help-icon">❓</div>
            <div className="help-content">
              <h4>Need Help?</h4>
              <p>Check our documentation</p>
            </div>
          </div>
        </div> */}
      </div>
    </>
  );
};

export default Sidebar;
