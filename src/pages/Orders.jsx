import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import "../styles/remianingPage.css";

const Orders = ({ onLogout, isMobile, isSidebarOpen, toggleSidebar }) => {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 8;

  // Mock order data
  const mockOrders = [
    { id: "ORD-001", customer: "John Smith", date: "2024-01-15", amount: "$245.99", status: "Delivered", items: 3 },
    { id: "ORD-002", customer: "Sarah Johnson", date: "2024-01-14", amount: "$129.50", status: "Processing", items: 2 },
    { id: "ORD-003", customer: "Mike Wilson", date: "2024-01-14", amount: "$89.99", status: "Pending", items: 1 },
    { id: "ORD-004", customer: "Emily Brown", date: "2024-01-13", amount: "$456.75", status: "Delivered", items: 5 },
    { id: "ORD-005", customer: "David Lee", date: "2024-01-12", amount: "$67.25", status: "Cancelled", items: 1 },
    { id: "ORD-006", customer: "Lisa Taylor", date: "2024-01-12", amount: "$324.50", status: "Shipped", items: 4 },
    { id: "ORD-007", customer: "Robert Chen", date: "2024-01-11", amount: "$199.99", status: "Delivered", items: 2 },
    { id: "ORD-008", customer: "Maria Garcia", date: "2024-01-11", amount: "$78.30", status: "Processing", items: 1 },
    { id: "ORD-009", customer: "James Miller", date: "2024-01-10", amount: "$550.00", status: "Shipped", items: 6 },
    { id: "ORD-010", customer: "Patricia Davis", date: "2024-01-09", amount: "$123.45", status: "Delivered", items: 3 },
  ];

  useEffect(() => {
    setOrders(mockOrders);
  }, []);

  // Filter orders based on status
  const filteredOrders = statusFilter === "All" 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  // Calculate pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#10b981';
      case 'Processing': return '#3b82f6';
      case 'Shipped': return '#8b5cf6';
      case 'Pending': return '#f59e0b';
      case 'Cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return '✅';
      case 'Processing': return '⚙️';
      case 'Shipped': return '🚚';
      case 'Pending': return '⏳';
      case 'Cancelled': return '❌';
      default: return '📦';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const statusOptions = ["All", "Delivered", "Processing", "Shipped", "Pending", "Cancelled"];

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
              <h1>Orders Management</h1>
              <p>Track and manage all customer orders</p>
            </div>
            <button className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Create Order
            </button>
          </div>

          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>Total Orders</h3>
                <div className="stat-value-large">1,847</div>
                <div className="stat-trend positive">+18% from last month</div>
              </div>
              <div className="stat-icon">📦</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>Revenue</h3>
                <div className="stat-value-large">$46,257</div>
                <div className="stat-trend positive">+24% from last month</div>
              </div>
              <div className="stat-icon">💰</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-card-content">
                <h3>Avg. Order Value</h3>
                <div className="stat-value-large">$142.50</div>
                <div className="stat-trend positive">+5.2% from last month</div>
              </div>
              <div className="stat-icon">📊</div>
            </div>
          </div>

          <div className="content-card">
            <div className="table-header">
              <div className="filters">
                <div className="status-filters">
                  {statusOptions.map(status => (
                    <button
                      key={status}
                      className={`status-filter-btn ${statusFilter === status ? 'active' : ''}`}
                      onClick={() => setStatusFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                
                <div className="date-filter">
                  <select className="period-select">
                    <option>Today</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                    <option>Custom Range</option>
                  </select>
                </div>
              </div>
              
              <div className="table-actions">
                <button className="btn-secondary">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 8H12M8 12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Export Report
                </button>
              </div>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentOrders.map(order => (
                    <tr key={order.id}>
                      <td>
                        <div className="order-id">
                          <span className="order-icon">📦</span>
                          {order.id}
                        </div>
                      </td>
                      <td>
                        <div className="customer-cell">
                          <div className="customer-avatar">
                            {order.customer.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="customer-info">
                            <div className="customer-name">{order.customer}</div>
                          </div>
                        </div>
                      </td>
                      <td>{formatDate(order.date)}</td>
                      <td>
                        <div className="items-count">
                          {order.items} item{order.items > 1 ? 's' : ''}
                        </div>
                      </td>
                      <td className="amount-cell">{order.amount}</td>
                      <td>
                        <div className="status-cell">
                          <div 
                            className="status-badge"
                            style={{ 
                              backgroundColor: getStatusColor(order.status) + '20',
                              color: getStatusColor(order.status)
                            }}
                          >
                            <span className="status-icon">{getStatusIcon(order.status)}</span>
                            {order.status}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="icon-btn" title="View Details">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M8 12C10.7614 12 13.3333 10.3333 14.6667 8C13.3333 5.66667 10.7614 4 8 4C5.23858 4 2.66667 5.66667 1.33333 8C2.66667 10.3333 5.23858 12 8 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M8 9.33333C8.73638 9.33333 9.33333 8.73638 9.33333 8C9.33333 7.26362 8.73638 6.66667 8 6.66667C7.26362 6.66667 6.66667 7.26362 6.66667 8C6.66667 8.73638 7.26362 9.33333 8 9.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          <button className="icon-btn" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M11.3333 2.66667C11.5084 2.49155 11.7163 2.35303 11.945 2.25905C12.1737 2.16508 12.4187 2.11755 12.6667 2.11905C12.9147 2.11755 13.1596 2.16508 13.3883 2.25905C13.617 2.35303 13.8249 2.49155 14 2.66667C14.1751 2.84178 14.3136 3.04966 14.4076 3.27838C14.5016 3.5071 14.5491 3.75206 14.5476 4C14.5491 4.24794 14.5016 4.4929 14.4076 4.72162C14.3136 4.95034 14.1751 5.15822 14 5.33333L5 14.3333L2 15L2.66667 12L11.3333 3.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                          <button className="icon-btn" title="Print Invoice">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M4 12H2V4C2 3.44772 2.44772 3 3 3H13C13.5523 3 14 3.44772 14 4V12H12M4 12V14C4 14.5523 4.44772 15 5 15H11C11.5523 15 12 14.5523 12 14V12M4 12H12M8 11H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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
                Showing {indexOfFirstOrder + 1} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} orders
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

          {/* Recent Activity Widget */}
          <div className="recent-activity">
            <div className="activity-header">
              <h3>Recent Order Activity</h3>
              <button className="view-all">View All</button>
            </div>
            <div className="activity-list">
              {[
                { order: "ORD-001", action: "Order shipped to customer", time: "2 hours ago" },
                { order: "ORD-002", action: "Payment received", time: "4 hours ago" },
                { order: "ORD-003", action: "New order placed", time: "6 hours ago" },
                { order: "ORD-004", action: "Order delivered successfully", time: "1 day ago" },
              ].map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">📦</div>
                  <div className="activity-content">
                    <p><strong>{activity.order}</strong> - {activity.action}</p>
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;