// pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import userImage from '../assets/background-admin.jpg';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { currentUser, logout } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('/api/users/all');
        setUsers(response.data.users || []);
      } catch (error) {
        setError('Failed to fetch users. Please try again.');
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleLogout = () => {
    logout();
  };

  const refreshUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('/api/users/all');
      setUsers(response.data.users || []);
    } catch (error) {
      setError('Failed to refresh users. Please try again.');
      console.error('Error refreshing users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats
  const totalUsers = users.length;
  const adminUsers = users.filter(user => user.role === 'admin').length;
  const regularUsers = users.filter(user => user.role === 'user').length;

  if (loading) return <div className="loading-container">Loading users...</div>;
  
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

          
      <div className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Welcome, {currentUser?.name} (Admin)</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
      
      {error && <div className="error-message">{error}</div>}

      {/* Stats Overview */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-number">{totalUsers}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{adminUsers}</div>
          <div className="stat-label">Admin Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{regularUsers}</div>
          <div className="stat-label">Regular Users</div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="admin-actions">
        <button className="action-button secondary" onClick={refreshUsers} disabled={loading}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/>
            <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/>
          </svg>
          Refresh Data
        </button>
      </div>

      <h3>All Registered Users ({totalUsers})</h3>
      
      {users.length === 0 ? (
        <div className="empty-state">
          <p>No users found.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;