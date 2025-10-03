// src/components/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Registration successful! Please log in.');
            navigate('/login');
        } catch (err) {
            console.error(err.response.data);
            alert(`Error: ${err.response.data.msg || 'Could not register'}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="form-container">
                <h1 className="form-title">🌱 Join Smart Farming</h1>
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            name="username" 
                            placeholder="Choose a username" 
                            value={formData.username}
                            onChange={onChange} 
                            required 
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            type="password" 
                            name="password" 
                            placeholder="Create a password" 
                            value={formData.password}
                            onChange={onChange} 
                            required 
                            className="form-input"
                        />
                    </div>
                    <button 
                        type="submit" 
                        className={`btn btn-secondary ${isLoading ? 'loading' : ''}`}
                        disabled={isLoading}
                        style={{ width: '100%', marginTop: '10px' }}
                    >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>
                <p style={{ 
                    textAlign: 'center', 
                    marginTop: '25px', 
                    color: '#666',
                    fontSize: '14px'
                }}>
                    Already have an account? <Link to="/login" className="link">Sign in here</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;