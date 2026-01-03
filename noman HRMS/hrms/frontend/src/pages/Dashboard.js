import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  if (!user) return <div className="loading fade-in">Loading...</div>;

  return (
    <div className="fade-in">
      <header>
        <h1>HRMS Dashboard <span ></span></h1>
        <nav>
          <ul>
            <li><Link to="/dashboard">Dashboard</Link></li>
            {(user.role === 'Admin' || user.role === 'HR') && <li><Link to="/employees">Employees</Link></li>}
            <li><Link to="/attendance">Attendance</Link></li>
            <li><Link to="/leaves">Leaves</Link></li>
            <li><Link to="/profile">Profile</Link></li>
            <li><button onClick={logout}>Logout</button></li>
          </ul>
        </nav>
      </header>
      <main>
        <div className="dashboard-content">
          <h2>Welcome, {user.name} <span className="gold-text">({user.role})</span></h2>
          <p>Experience the ultimate HR management system with our premium VIP interface. Navigate through your dashboard with elegance and efficiency.</p>
          
          <div className="card">
            <h3>Quick Actions</h3>
            <p>Access your most frequently used features with our streamlined navigation.</p>
            <div style={{marginTop: '1rem'}}>
              <Link to="/attendance" className="btn btn-primary">View Attendance</Link>
              <Link to="/leaves" className="btn btn-secondary">Manage Leaves</Link>
              {(user.role === 'Admin' || user.role === 'HR') && (
                <Link to="/employees" className="btn btn-primary">Employee Management</Link>
              )}
            </div>
          </div>

          <div className="card">
            <h3>System Overview</h3>
            <p>Your HRMS system is fully operational with premium features enabled.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;