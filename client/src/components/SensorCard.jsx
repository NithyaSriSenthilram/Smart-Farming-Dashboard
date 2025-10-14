// src/components/SensorCard.jsx
import React from 'react';

function SensorCard({ title, value, unit, time }) {
    const cardStyle = {
        padding: '30px',
        borderRadius: '20px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        width: '280px',
        textAlign: 'center',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden'
    };

    const valueStyle = {
        fontSize: '3rem',
        fontWeight: '700',
        margin: '15px 0',
        color: '#1e40af',
        textShadow: '0 2px 4px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
    };

    const titleStyle = {
        margin: '0 0 15px 0',
        color: '#333',
        fontSize: '1.2rem',
        fontWeight: '600'
    };

    const timeStyle = {
        color: '#666',
        margin: '15px 0 0 0',
        fontSize: '0.9rem',
        fontStyle: 'italic'
    };

    const unitStyle = {
        fontSize: '1.5rem',
        marginLeft: '8px',
        color: '#4facfe',
        fontWeight: '600',
        opacity: 1
    };

    return (
        <div 
            style={cardStyle}
            className="card"
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
            }}
        >
            <h3 style={titleStyle}>{title}</h3>
            <div style={valueStyle}>
                <span>{value !== null ? value : 'N/A'}</span>
                <span style={unitStyle}>{unit}</span>
            </div>
            <p style={timeStyle}>Last update: {time}</p>
            
            {/* Animated background gradient */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #4facfe, #00f2fe, #4facfe, #00f2fe)',
                backgroundSize: '200% 100%',
                animation: 'gradientShift 3s ease infinite'
            }} />
        </div>
    );
}

export default SensorCard;