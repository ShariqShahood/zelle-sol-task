import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            isLoggedIn ? 
            <Navigate to="/" /> : 
            <Login onLogin={handleLogin} />
          } 
        />
        
        <Route 
          path="/" 
          element={
            isLoggedIn ? 
            <Dashboard 
              onLogout={handleLogout} 
              isMobile={isMobile}
              isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}
            /> : 
            <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/users" 
          element={
            isLoggedIn ? 
            <Users 
              onLogout={handleLogout} 
              isMobile={isMobile}
              isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}
            /> : 
            <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/orders" 
          element={
            isLoggedIn ? 
            <Orders 
              onLogout={handleLogout} 
              isMobile={isMobile}
              isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}
            /> : 
            <Navigate to="/login" />
          } 
        />
        
        <Route 
          path="/settings" 
          element={
            isLoggedIn ? 
            <Settings 
              onLogout={handleLogout} 
              isMobile={isMobile}
              isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}
            /> : 
            <Navigate to="/login" />
          } 
        />
        
        <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
