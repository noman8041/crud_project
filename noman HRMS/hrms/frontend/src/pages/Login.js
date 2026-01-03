import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Employee');
  const [error, setError] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();
  const BASE_URL = 'http://localhost:5000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? 'register' : 'login';
      const data = isRegister ? { name, email, password, role } : { email, password };
      const response = await axios.post(`${BASE_URL}/api/users/${endpoint}`, data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(isRegister ? 'Registration failed' : 'Invalid credentials');
    }
  };

  return (
    <div className="fade-in" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div className="card" style={{maxWidth: '500px', width: '100%', margin: '2rem'}}>
        <h2 style={{textAlign: 'center', marginBottom: '2rem'}}>{isRegister ? 'Create Account' : 'Login'}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {isRegister && (
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Employee">Employee</option>
                <option value="HR">HR Manager</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>
          )}
          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>
            {isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>
        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <button 
            onClick={() => setIsRegister(!isRegister)} 
            className="btn btn-secondary"
            style={{width: '100%'}}
          >
            {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;