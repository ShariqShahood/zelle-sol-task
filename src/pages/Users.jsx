import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import "../styles/remianingPage.css";

const Users = ({ onLogout, isMobile, isSidebarOpen, toggleSidebar }) => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;

  // Mock user data
  const mockUsers = [
    { id: 1, name: "John Smith", email: "john@example.com", role: "Admin", status: "Active", lastActive: "2 hours ago", avatar: "JS" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", role: "User", status: "Active", lastActive: "1 day ago", avatar: "SJ" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", role: "Editor", status: "Inactive", lastActive: "3 days ago", avatar: "MW" },
    { id: 4, name: "Emily Brown", email: "emily@example.com", role: "User", status: "Active", lastActive: "5 hours ago", avatar: "EB" },
    { id: 5, name: "David Lee", email: "david@example.com", role: "Admin", status: "Active", lastActive: "Just now", avatar: "DL" },
    { id: 6, name: "Lisa Taylor", email: "lisa@example.com", role: "User", status: "Pending", lastActive: "1 week ago", avatar: "LT" },
    { id: 7, name: "Robert Chen", email: "robert@example.com", role: "Editor", status: "Active", lastActive: "2 days ago", avatar: "RC" },
    { id: 8, name: "Maria Garcia", email: "maria@example.com", role: "User", status: "Active", lastActive: "4 hours ago", avatar: "MG" },
    { id: 9, name: "James Miller", email: "james@example.com", role: "User", status: "Inactive", lastActive: "2 weeks ago", avatar: "JM" },
    { id: 10, name: "Patricia Davis", email: "patricia@example.com", role: "Admin", status: "Active", lastActive: "Yesterday", avatar: "PD" },
  ];

  useEffect(() => {
    setUsers(mockUsers);
  }, []);

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(currentUsers.map(user => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedUsers.length > 0) {
      const updatedUsers = users.filter(user => !selectedUsers.includes(user.id));
      setUsers(updatedUsers);
      setSelectedUsers([]);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Inactive': return '#ef4444';
      case 'Pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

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
              <h1>Users Management</h1>
              <p>Manage your team members and their account permissions</p>
            </div>
            <button className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Add New User
            </button>
          </div>

          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>Total Users</h3>
                <div className="stat-value-large">1,247</div>
                <div className="stat-trend positive">+12% from last month</div>
              </div>
              <div className="stat-icon">👥</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>Active Users</h3>
                <div className="stat-value-large">1,042</div>
                <div className="stat-trend positive">+8% from last week</div>
              </div>
              <div className="stat-icon">✅</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>New Users</h3>
                <div className="stat-value-large">84</div>
                <div className="stat-trend positive">+23% from last month</div>
              </div>
              <div className="stat-icon">🆕</div>
            </div>
          </div>

          <div className="content-card">
            <div className="table-header">
              <div className="search-box">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14 14L11.1 11.1M12.6667 7.33333C12.6667 10.2789 10.2789 12.6667 7.33333 12.6667C4.38781 12.6667 2 10.2789 2 7.33333C2 4.38781 4.38781 2 7.33333 2C10.2789 2 12.6667 4.38781 12.6667 7.33333Z" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input 
                  type="text" 
                  placeholder="Search users by name, email, or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="table-actions">
                {selectedUsers.length > 0 && (
                  <button className="btn-danger" onClick={handleDeleteSelected}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4H14M5.33333 4V2.66667C5.33333 2.29848 5.63181 2 6 2H10C10.3682 2 10.6667 2.29848 10.6667 2.66667V4M6.66667 7.33333V11.3333M9.33333 7.33333V11.3333M12 4V13.3333C12 13.7015 11.7015 14 11.3333 14H4.66667C4.29848 14 4 13.7015 4 13.3333V4H12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Delete Selected ({selectedUsers.length})
                  </button>
                )}
                <button className="btn-secondary">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 8H12M8 12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Export CSV
                </button>
              </div>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>
                      <input 
                        type="checkbox" 
                        onChange={handleSelectAll}
                        checked={selectedUsers.length === currentUsers.length && currentUsers.length > 0}
                      />
                    </th>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Active</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleSelectUser(user.id)}
                        />
                      </td>
                      <td>
                        <div className="user-cell">
                          <div className="user-avatar" style={{ background: `linear-gradient(135deg, #3c81f0 0%, #1e40af 100%)` }}>
                            {user.avatar}
                          </div>
                          <div className="user-info">
                            <div className="user-name">{user.name}</div>
                            <div className="user-email">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`role-badge ${user.role.toLowerCase()}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <div className="status-cell">
                          <div className="status-indicator" style={{ backgroundColor: getStatusColor(user.status) }}></div>
                          <span>{user.status}</span>
                        </div>
                      </td>
                      <td>{user.lastActive}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M11.3333 2.66667C11.5084 2.49155 11.7163 2.35303 11.945 2.25905C12.1737 2.16508 12.4187 2.11755 12.6667 2.11905C12.9147 2.11755 13.1596 2.16508 13.3883 2.25905C13.617 2.35303 13.8249 2.49155 14 2.66667C14.1751 2.84178 14.3136 3.04966 14.4076 3.27838C14.5016 3.5071 14.5491 3.75206 14.5476 4C14.5491 4.24794 14.5016 4.4929 14.4076 4.72162C14.3136 4.95034 14.1751 5.15822 14 5.33333L5 14.3333L2 15L2.66667 12L11.3333 3.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          <button className="icon-btn" title="View">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M8 12C10.7614 12 13.3333 10.3333 14.6667 8C13.3333 5.66667 10.7614 4 8 4C5.23858 4 2.66667 5.66667 1.33333 8C2.66667 10.3333 5.23858 12 8 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M8 9.33333C8.73638 9.33333 9.33333 8.73638 9.33333 8C9.33333 7.26362 8.73638 6.66667 8 6.66667C7.26362 6.66667 6.66667 7.26362 6.66667 8C6.66667 8.73638 7.26362 9.33333 8 9.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          <button className="icon-btn danger" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M4 4H12M5.33333 4V2.66667C5.33333 2.29848 5.63181 2 6 2H10C10.3682 2 10.6667 2.29848 10.6667 2.66667V4M6.66667 7.33333V11.3333M9.33333 7.33333V11.3333M12 4V13.3333C12 13.7015 11.7015 14 11.3333 14H4.66667C4.29848 14 4 13.7015 4 13.3333V4H12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <div className="table-info">
                Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} users
              </div>
              <div className="pagination">
                <button 
                  className="pagination-btn"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button 
                  className="pagination-btn"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;