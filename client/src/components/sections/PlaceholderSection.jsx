import React from 'react';

function PlaceholderSection({ title, icon, description, features = [] }) {
    return (
        <div>
            {/* Header */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '30px',
                marginBottom: '30px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <h1 style={{
                    color: 'white',
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    margin: '0 0 10px 0',
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                    {icon} {title}
                </h1>
                <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '1.1rem',
                    margin: 0
                }}>
                    {description}
                </p>
            </div>

            {/* Coming Soon Content */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '40px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: '4rem',
                    marginBottom: '20px',
                    opacity: 0.6
                }}>
                    {icon}
                </div>
                
                <h2 style={{
                    color: '#333',
                    fontSize: '2rem',
                    margin: '0 0 15px 0'
                }}>
                    Coming Soon
                </h2>
                
                <p style={{
                    color: '#666',
                    fontSize: '1.1rem',
                    margin: '0 0 30px 0',
                    lineHeight: '1.6'
                }}>
                    This feature is currently under development. We're working hard to bring you the best smart farming experience.
                </p>

                {features.length > 0 && (
                    <div style={{
                        background: 'rgba(102, 126, 234, 0.1)',
                        borderRadius: '12px',
                        padding: '20px',
                        margin: '20px 0',
                        border: '1px solid rgba(102, 126, 234, 0.2)'
                    }}>
                        <h3 style={{
                            color: '#333',
                            margin: '0 0 15px 0'
                        }}>
                            Planned Features:
                        </h3>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            textAlign: 'left'
                        }}>
                            {features.map((feature, index) => (
                                <li key={index} style={{
                                    padding: '8px 0',
                                    color: '#555',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}>
                                    <span style={{ color: '#667eea' }}>✓</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '15px',
                    marginTop: '30px',
                    flexWrap: 'wrap'
                }}>
                    <button style={{
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        opacity: 0.6
                    }} disabled>
                        🔔 Notify Me
                    </button>
                    <button style={{
                        padding: '12px 24px',
                        border: 'none',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        color: 'white',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        opacity: 0.6
                    }} disabled>
                        💡 Suggest Features
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PlaceholderSection;
