import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
    if (success) setSuccess('');
  };

 // In your handleSubmit function in SignUp.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');
  setLoading(true);

  if (formData.password !== formData.passwordConfirm) {
    setLoading(false);
    return setError('Passwords do not match');
  }

  if (formData.password.length < 6) {
    setLoading(false);
    return setError('Password should be at least 6 characters');
  }

  try {
    // Only send name, email, password, and role to backend
    const signupData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role
    };
    
    console.log('Sending signup data:', signupData); // ADD THIS LINE
    
    const result = await signup(signupData);

    if (result.success) {
      setSuccess('User registered successfully');
      
      // Redirect based on role after successful signup
      setTimeout(() => {
        if (formData.role === 'admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/user-dashboard');
        }
      }, 1500);
    } else {
      setError(result.message || 'Signup failed. Please try again.');
    }
  } catch (err) {
    setError('Network error. Please check if the server is running.');
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="split-container">
      {/* Left Side - Form */}
      <div className="form-side">
        <div className="auth-container">
          <div className="auth-form">
            <h2>Sign Up</h2>
            <p>Purpose to find better when you have an answer.</p>
            
            {error && <div className="signup-error-message">{error}</div>}
            {success && <div className="signup-success-message">{success}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>FULL NAME</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label>EMAIL ADDRESS</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="yourmail@mail.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>PASSWORD</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your Password"
                  required
                />
              </div>

              <div className="form-group">
                <label>CONFIRM PASSWORD</label>
                <input
                  type="password"
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  placeholder="Confirm your Password"
                  required
                />
              </div>

              <div className="form-group">
                <label>ACCOUNT TYPE</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="role-select"
                >
                  <option value="user">👤 User Account</option>
                  <option value="admin">👑 Admin Account</option>
                </select>
              </div>

              <button type="submit" disabled={loading} className="signup-button">
                {loading ? 'Creating Account...' : 'Register Here!'}
              </button>
            </form>

            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Welcome Content */}
      <div className="welcome-side">
        <div className="welcome-content">
          <h1>Welcome to Dashboard</h1>
          <p>Get yourself one. Listening to better opportunities.</p>
          
          <div className="welcome-features">
            <div className="welcome-feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Secure authentication</span>
            </div>
            <div className="welcome-feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <span>Role-based access control</span>
            </div>
            <div className="welcome-feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
              </svg>
              <span>Real-time notifications</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;