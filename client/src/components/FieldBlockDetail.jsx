import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

export default function FieldBlockDetail() {
  const { id } = useParams();
  const [sensors, setSensors] = useState([]);

  const [reading, setReading] = useState({});

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        // fetch sensors for this block
        const res = await axios.get(`http://localhost:5001/api/sensors?fieldBlock=${id}`, { headers: { 'x-auth-token': token } });
        console.log('Sensors loaded:', res.data);
        setSensors(res.data || []);
      } catch (err) {
        console.error('Error loading sensors:', err);
        alert('Error loading sensors: ' + (err.response?.data?.message || err.message));
      }
    };
    fetch();
  }, [id]);

  const submitReading = async (sensorId) => {
    try {
      const token = localStorage.getItem('token');
      const value = parseFloat(reading[sensorId]);
      if (isNaN(value)) {
        alert('Enter a numeric value');
        return;
      }
      
      const unitMap = { 
        temperature: '°C', 
        humidity: '%', 
        soil_moisture: '%', 
        light: 'lux', 
        ph: 'pH', 
        pressure: 'kPa',
        nitrogen: 'mg/kg',
        phosphorus: 'mg/kg',
        potassium: 'mg/kg'
      };
      
      const sensor = sensors.find(s => s._id === sensorId);
      if (!sensor) {
        alert('Sensor not found');
        return;
      }
      
      const unit = unitMap[sensor.sensorType.toLowerCase()] || 'unit';
      
      console.log('Submitting:', { sensorId, value, unit });
      
      const response = await axios.post(
        'http://localhost:5001/api/sensordata', 
        { sensorId, value, unit }, 
        { headers: { 'x-auth-token': token } }
      );
      
      console.log('Response:', response.data);
      alert('Reading submitted successfully!');
      
      // Clear the input after successful submission
      setReading(prev => ({ ...prev, [sensorId]: '' }));
    } catch (err) {
      console.error('Full error:', err);
      console.error('Error response:', err.response?.data);
      alert('Error submitting reading: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      animation: 'fadeInUp 0.6s ease-out'
    }}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(-20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .sensor-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            animation: slideIn 0.5s ease-out;
            animation-fill-mode: both;
          }
          .sensor-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          }
          .form-input {
            transition: all 0.3s ease;
            border: 2px solid #e1e5e9;
          }
          .form-input:focus {
            border-color: #0ea5e9;
            box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
            transform: scale(1.02);
          }
          .btn-primary {
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
          }
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(14, 165, 233, 0.3);
          }
          .btn-primary:active {
            transform: translateY(0);
          }
          .btn-secondary {
            transition: all 0.3s ease;
          }
          .btn-secondary:hover {
            background: #b8b8b8;
            transform: translateY(-1px);
          }
          .reading-input {
            transition: all 0.3s ease;
            border: 2px solid #e1e5e9;
          }
          .reading-input:focus {
            border-color: #10b981;
            box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
            transform: scale(1.02);
          }
        `}
      </style>

      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        animation: 'fadeInUp 0.8s ease-out'
      }}>
        <h2 style={{
          color: '#1a365d',
          marginBottom: '10px',
          fontSize: '2.5rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>📊 Sensor Readings</h2>
        <p style={{
          color: '#64748b',
          fontSize: '1.1rem',
          margin: 0
        }}>Submit real-time sensor data for monitoring</p>
      </div>

      <div style={{
        marginBottom: '30px',
        animation: 'slideIn 0.7s ease-out'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(59, 130, 246, 0.1))',
          borderRadius: '12px',
          border: '1px solid rgba(14, 165, 233, 0.2)'
        }}>
          <h3 style={{
            color: '#1a365d',
            margin: '0 0 8px 0',
            fontSize: '1.2rem',
            fontWeight: '700'
          }}>� Sensor Management</h3>
          <p style={{
            color: '#64748b',
            margin: 0,
            fontSize: '0.9rem'
          }}>Submit real-time readings for your sensors below</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {sensors.map((s, index) => (
          <div
            key={s._id}
            className="sensor-card"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9))',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div style={{
              fontWeight: '800',
              fontSize: '20px',
              marginBottom: '12px',
              color: '#1a365d'
            }}>
              {s.sensorType.charAt(0).toUpperCase() + s.sensorType.slice(1).replace('_', ' ')} — {s.status || 'Active'}
            </div>
            <div style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <input
                placeholder="Enter value"
                value={reading[s._id] || ''}
                onChange={e => setReading(prev => ({ ...prev, [s._id]: e.target.value }))}
                className="reading-input"
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: '500',
                  flex: 1
                }}
              />
              <button
                onClick={() => submitReading(s._id)}
                className="btn-primary"
                style={{
                  padding: '12px 20px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  fontSize: '16px',
                  minWidth: '100px'
                }}
              >
                Submit
              </button>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{
                fontSize: '12px',
                color: '#94a3b8',
                fontWeight: '500'
              }}>
                Real-time sensor reading
              </span>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: s.status === 'active' ? '#10b981' : '#f59e0b'
              }}></div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '40px',
        textAlign: 'center',
        animation: 'fadeInUp 1s ease-out'
      }}>
        <Link
          to="/dashboard/farms"
          className="btn-secondary"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '14px 24px',
            background: 'linear-gradient(135deg, #64748b, #475569)',
            color: 'white',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '16px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          ← Back to Farms
        </Link>
      </div>
    </div>
  );
}
