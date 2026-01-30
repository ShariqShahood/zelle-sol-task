import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import "../styles/dashboard.css";

const Dashboard = ({ onLogout }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
      if (window.innerWidth > 1000) {
        setIsSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  const statsData = [
    { title: "Total Users", value: "12,847", change: "+12%", trend: "up" },
    { title: "Total Revenue", value: "$46,257", change: "+18%", trend: "up" },
    { title: "Total Orders", value: "3,240", change: "+8%", trend: "up" },
    { title: "Conversion Rate", value: "4.67%", change: "+2.1%", trend: "up" },
    { title: "Active Users", value: "8,450", change: "+5%", trend: "up" },
    { title: "Avg. Order Value", value: "$142.50", change: "+3.2%", trend: "up" },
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
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1>Dashboard Overview</h1>
            <p>Welcome to your dashboard. Here's what's happening with your business today.</p>
          </div>
          
          <div className="cards-grid">
            {statsData.map((stat, index) => (
              <StatCard 
                key={index}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                trend={stat.trend}
              />
            ))}
          </div>
          
          <div className="dashboard-widgets">
            <div className="widget">
              <div className="widget-header">
                <h3>Revenue Overview</h3>
                <select className="period-select">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>
              <div className="chart-placeholder">
                <div className="chart-line"></div>
                <div className="chart-line"></div>
                <div className="chart-line"></div>
              </div>
            </div>
            
            <div className="widget">
              <div className="widget-header">
                <h3>Recent Activity</h3>
                <button className="view-all">View All</button>
              </div>
              <div className="activity-list">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="activity-item">
                    <div className="activity-icon">📊</div>
                    <div className="activity-content">
                      <p>New order #ORD-{1000 + item} received</p>
                      <span>2 hours ago</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
