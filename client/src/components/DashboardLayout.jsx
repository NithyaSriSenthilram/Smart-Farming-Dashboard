import React from 'react';
import { useNavigate } from 'react-router-dom';

function DashboardLayout({ children, activeSection, onSectionChange }) {
    const navigate = useNavigate();

    const sections = [
        { id: 'overview', label: 'Farm Monitoring', icon: '🏠' },
        { id: 'farms', label: 'Farms', icon: '🌾' },
        { id: 'crops', label: 'Crops', icon: '🌱' },
        { id: 'analytics', label: 'Analytics', icon: '📈' },
        { id: 'fertilizer', label: 'Fertilizer Advisor', icon: '🌾' },
        { id: 'pesticide', label: 'Pesticide Advisor', icon: '🐛' }
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            display: 'flex'
        }}>
            {/* Sidebar */}
            <div style={{
                width: '280px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRight: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Logo/Title */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '40px',
                    padding: '20px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h1 style={{
                        color: 'white',
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        margin: 0,
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}>
                        🌱 Smart Farming
                    </h1>
                    <p style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '0.9rem',
                        margin: '5px 0 0 0'
                    }}>
                        Dashboard
                    </p>
                </div>

                {/* Navigation Menu */}
                <nav style={{ flex: 1 }}>
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => {
                                onSectionChange(section.id);
                                // navigate to farms page if the farms section is clicked
                                if (section.id === 'farms') navigate('/dashboard/farms');
                            }}
                            style={{
                                width: '100%',
                                padding: '15px 20px',
                                margin: '8px 0',
                                border: 'none',
                                borderRadius: '12px',
                                background: activeSection === section.id 
                                    ? 'rgba(255, 255, 255, 0.2)' 
                                    : 'transparent',
                                color: 'white',
                                fontSize: '16px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                textAlign: 'left'
                            }}
                            onMouseEnter={(e) => {
                                if (activeSection !== section.id) {
                                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                    e.target.style.transform = 'translateX(5px)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeSection !== section.id) {
                                    e.target.style.background = 'transparent';
                                    e.target.style.transform = 'translateX(0)';
                                }
                            }}
                        >
                            <span style={{ fontSize: '1.2rem' }}>{section.icon}</span>
                            {section.label}
                        </button>
                    ))}
                </nav>

                {/* User Actions */}
                <div style={{
                    padding: '20px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            width: '100%',
                            padding: '12px',
                            border: 'none',
                            borderRadius: '10px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                            e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{
                flex: 1,
                padding: '30px',
                overflow: 'auto'
            }}>
                {children}
            </div>
        </div>
    );
}

export default DashboardLayout;
