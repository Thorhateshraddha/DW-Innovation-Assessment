 // pages/UserDashboard.jsx (Fixed)
import React from 'react';
import { useAuth } from '../context/AuthContext';
import userImage from '../assets/userimage.jpg'; // Import the background image

const UserDashboard = () => {
  const { currentUser, logout } = useAuth();

  // Sample stats data
  const userStats = [
    { label: 'Days Active', value: '12' },
    { label: 'Tasks Completed', value: '24' },
    { label: 'Achievements', value: '3' }
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div 
      className="dashboard-container" 
      style={{ 
        backgroundImage: `url(${userImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}
    >
      <div className="dashboard-overlay">
        <div className="dashboard-header">
          <div>
            <h2>Welcome back, {currentUser?.name}!</h2>
            <p>Here's your personal dashboard</p>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
        
        <div className="profile-card">
          <h3>Your Profile</h3>
          <div className="profile-info">
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <div className="info-content">
                <strong>Full Name</strong>
                <span>{currentUser?.name || 'N/A'}</span>
              </div>
            </div>
            
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <div className="info-content">
                <strong>Email Address</strong>
                <span>{currentUser?.email || 'N/A'}</span>
              </div>
            </div>
            
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
              <div className="info-content">
                <strong>Account Type</strong>
                <span>{currentUser?.role ? currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1) : 'User'}</span>
              </div>
            </div>
            
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <div className="info-content">
                <strong>Member Since</strong>
                <span>{currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                }) : 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          {userStats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h4>Quick Actions</h4>
          <div className="action-buttons">
            <button className="action-button primary">Edit Profile</button>
            <button className="action-button secondary">Settings</button>
            <button className="action-button secondary">Help Center</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;