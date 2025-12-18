import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    phone: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/home');
  };

  return (
    <div style={{height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', position: 'fixed', top: 0, left: 0, overflow: 'auto'}}>
      <div style={{backgroundColor: 'white', padding: '50px', borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', width: '450px'}}>
        <h2 style={{textAlign: 'center', color: '#ef5598ff', marginBottom: '10px', fontSize: '36px'}}>Welcome Back</h2>
        <p style={{textAlign: 'center', color: '#999', marginBottom: '30px'}}>Login to access TechStore</p>
        <form onSubmit={handleLogin}>
          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Username</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} placeholder="Enter your username" />
          </div>
          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} placeholder="Enter your email" />
          </div>
          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} placeholder="Enter your phone number" />
          </div>
          <div style={{marginBottom: '30px'}}>
            <label style={{display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500'}}>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '16px'}} placeholder="Enter your password" />
          </div>
          <button type="submit" style={{width: '100%', padding: '14px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer'}}>Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
