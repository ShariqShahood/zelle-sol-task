import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import "../styles/remianingPage.css";

const Settings = ({ onLogout, isMobile, isSidebarOpen, toggleSidebar }) => {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    siteName: "Zelle Solution",
    siteUrl: "https://zelle-solution.com",
    email: "admin@zelle-solution.com",
    timezone: "UTC+05:00",
    dateFormat: "MM/DD/YYYY",
    language: "en",
    notifications: {
      email: true,
      push: true,
      sms: false,
      weeklyReports: true,
    },
    privacy: {
      profileVisibility: "public",
      showEmail: true,
      showActivity: true,
    },
    security: {
      twoFactorAuth: false,
      loginAlerts: true,
      sessionTimeout: 30,
    }
  });

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNotificationChange = (type) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: !prev.notifications[type]
      }
    }));
  };

  const handleSaveSettings = () => {
    // In a real app, you would save to backend here
    alert("Settings saved successfully!");
  };

  const tabs = [
    { id: "general", label: "General", icon: "⚙️" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "privacy", label: "Privacy", icon: "🔒" },
    { id: "security", label: "Security", icon: "🛡️" },
    { id: "billing", label: "Billing", icon: "💳" },
  ];

  return (
    <div className="dashboard">
      <Sidebar 
        isMobile={isMobile} 
        isSidebarOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar} 
      />
      
      <div className="main">
        <Navbar 
          onLogout={onLogout} 
          toggleSidebar={toggleSidebar}
          isMobile={isMobile}
        />
        
        <div className="page-content">
          <div className="page-header">
            <div>
              <h1>Settings</h1>
              <p>Manage your account settings and preferences</p>
            </div>
          </div>

          <div className="settings-container">
            <div className="settings-sidebar">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  <span className="tab-label">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="settings-content">
              {activeTab === "general" && (
                <div className="settings-section">
                  <h2>General Settings</h2>
                  <p className="section-description">Manage your basic account information and preferences</p>
                  
                  <div className="settings-form">
                    <div className="form-group">
                      <label htmlFor="siteName">Site Name</label>
                      <input
                        id="siteName"
                        type="text"
                        value={settings.siteName}
                        onChange={(e) => setSettings({...settings, siteName: e.target.value})}
                        placeholder="Enter site name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="siteUrl">Site URL</label>
                      <input
                        id="siteUrl"
                        type="url"
                        value={settings.siteUrl}
                        onChange={(e) => setSettings({...settings, siteUrl: e.target.value})}
                        placeholder="https://example.com"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="email">Contact Email</label>
                      <input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings({...settings, email: e.target.value})}
                        placeholder="admin@example.com"
                      />
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="timezone">Timezone</label>
                        <select
                          id="timezone"
                          value={settings.timezone}
                          onChange={(e) => setSettings({...settings, timezone: e.target.value})}
                        >
                          <option value="UTC+00:00">UTC+00:00 (GMT)</option>
                          <option value="UTC+05:00">UTC+05:00 (PKT)</option>
                          <option value="UTC-05:00">UTC-05:00 (EST)</option>
                          <option value="UTC-08:00">UTC-08:00 (PST)</option>
                          <option value="UTC+01:00">UTC+01:00 (CET)</option>
                        </select>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="dateFormat">Date Format</label>
                        <select
                          id="dateFormat"
                          value={settings.dateFormat}
                          onChange={(e) => setSettings({...settings, dateFormat: e.target.value})}
                        >
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="language">Language</label>
                      <select
                        id="language"
                        value={settings.language}
                        onChange={(e) => setSettings({...settings, language: e.target.value})}
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="zh">Chinese</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="settings-section">
                  <h2>Notification Settings</h2>
                  <p className="section-description">Choose what notifications you want to receive</p>
                  
                  <div className="settings-form">
                    <div className="toggle-group">
                      <h3>Email Notifications</h3>
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>Email Notifications</h4>
                          <p>Receive notifications via email</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.notifications.email}
                            onChange={() => handleNotificationChange('email')}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                      
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>Weekly Reports</h4>
                          <p>Receive weekly summary reports</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.notifications.weeklyReports}
                            onChange={() => handleNotificationChange('weeklyReports')}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                    </div>
                    
                    <div className="toggle-group">
                      <h3>Push Notifications</h3>
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>Push Notifications</h4>
                          <p>Receive browser push notifications</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.notifications.push}
                            onChange={() => handleNotificationChange('push')}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                    </div>
                    
                    <div className="toggle-group">
                      <h3>SMS Notifications</h3>
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>SMS Alerts</h4>
                          <p>Receive important alerts via SMS</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.notifications.sms}
                            onChange={() => handleNotificationChange('sms')}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="settings-section">
                  <h2>Security Settings</h2>
                  <p className="section-description">Manage your account security and authentication</p>
                  
                  <div className="settings-form">
                    <div className="toggle-group">
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>Two-Factor Authentication</h4>
                          <p>Add an extra layer of security to your account</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.security.twoFactorAuth}
                            onChange={() => handleInputChange('security', 'twoFactorAuth', !settings.security.twoFactorAuth)}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                      
                      <div className="toggle-item">
                        <div className="toggle-info">
                          <h4>Login Alerts</h4>
                          <p>Get notified of new logins to your account</p>
                        </div>
                        <label className="toggle-switch">
                          <input
                            type="checkbox"
                            checked={settings.security.loginAlerts}
                            onChange={() => handleInputChange('security', 'loginAlerts', !settings.security.loginAlerts)}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="sessionTimeout">Session Timeout (minutes)</label>
                      <input
                        id="sessionTimeout"
                        type="range"
                        min="5"
                        max="120"
                        step="5"
                        value={settings.security.sessionTimeout}
                        onChange={(e) => handleInputChange('security', 'sessionTimeout', parseInt(e.target.value))}
                      />
                      <div className="range-value">{settings.security.sessionTimeout} minutes</div>
                    </div>
                    
                    <div className="security-actions">
                      <button className="btn-secondary">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 10V8M8 6H8.01M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Change Password
                      </button>
                      <button className="btn-secondary danger">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 12C10.7614 12 13.3333 10.3333 14.6667 8C13.3333 5.66667 10.7614 4 8 4C5.23858 4 2.66667 5.66667 1.33333 8C2.66667 10.3333 5.23858 12 8 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M8 9.33333C8.73638 9.33333 9.33333 8.73638 9.33333 8C9.33333 7.26362 8.73638 6.66667 8 6.66667C7.26362 6.66667 6.66667 7.26362 6.66667 8C6.66667 8.73638 7.26362 9.33333 8 9.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        View Active Sessions
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="settings-actions">
                <button className="btn-secondary">Cancel</button>
                <button className="btn-primary" onClick={handleSaveSettings}>Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;