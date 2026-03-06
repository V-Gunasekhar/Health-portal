import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State to hold the message
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = [
      { email: "v.gunasekhar7927@gmail.com", password: "123" },
      { email: "velakapuramguna7927@gmail.com", password: "321" }
    ];

    const validUser = users.find(user => user.email === email && user.password === password);


    if (validUser) {
      setError('');
      const userData = { name: email.split('@')[0], email: email };
      localStorage.setItem('user', JSON.stringify(userData));
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };
  

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 style={{ marginBottom: '20px' }}>Patient Login</h2>

        {/* ✅ Conditional Rendering: Only shows if error has a value */}
        {error && (
          <div style={{ 
            color: '#dc2626', 
            backgroundColor: '#fee2e2', 
            padding: '10px', 
            borderRadius: '4px', 
            marginBottom: '10px',
            fontSize: '0.9rem',
            border: '1px solid #fecaca'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Enter Email" 
            required 
            style={{ width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ddd' }}
            onChange={(e) => {
              setEmail(e.target.value);
              if(error) setError(''); // Clear error when user starts correcting it
            }}
          />
          <input 
            type="password" 
            placeholder="Enter Password" 
            required 
            style={{ width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ddd' }}
            onChange={(e) => {
              setPassword(e.target.value);
              if(error) setError(''); // Clear error when user starts correcting it
            }}
          />
          <button type="submit" style={{ width: '100%', padding: '10px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}