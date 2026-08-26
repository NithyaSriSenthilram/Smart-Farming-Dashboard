import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function FarmList() {
  const [farms, setFarms] = useState([]);
  const [stats, setStats] = useState({});
  const [creating, setCreating] = useState(false);
  const [newFarm, setNewFarm] = useState({ farmName: '', location: '', size: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Helper function to convert Decimal128 to number
  const getNumericValue = (value) => {
    if (!value) return null;
    if (typeof value === 'number') return value;
    if (typeof value === 'string') return parseFloat(value);
    if (value.$numberDecimal) return parseFloat(value.$numberDecimal);
    if (typeof value === 'object' && value.toString) {
      const str = value.toString();
      return str === '[object Object]' ? null : parseFloat(str);
    }
    return null;
  };

  useEffect(() => {
    const fetchFarms = async () => {
      console.log('Fetching farms...');
      try {
        const token = localStorage.getItem('token');
        console.log('Token:', token);
        const res = await axios.get('http://localhost:5001/api/farms', { headers: { 'x-auth-token': token } });
        console.log('Farms fetched:', res.data);
        setFarms(res.data);
        // fetch related counts for each farm
        const statsObj = {};
        await Promise.all(res.data.map(async (f) => {
          try {
            const blocks = await axios.get(`http://localhost:5001/api/fieldblocks?farm=${f._id}`, { headers: { 'x-auth-token': token } });
            const sensors = await axios.get(`http://localhost:5001/api/sensors?farm=${f._id}`, { headers: { 'x-auth-token': token } });
            statsObj[f._id] = { blockCount: blocks.data.length, sensorCount: sensors.data.length };
          } catch {
              statsObj[f._id] = { blockCount: 0, sensorCount: 0 };
            }
        }));
        setStats(statsObj);
        setLoading(false);
      } catch (err) {
        console.error('Could not fetch farms', err);
        setLoading(false);
      }
    };
    fetchFarms();
  }, []);

  const createFarm = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const farmData = {
        farmName: newFarm.farmName.trim(),
        location: newFarm.location.trim()
      };
      if (newFarm.size.trim()) farmData.size = newFarm.size.trim();

      const created = await axios.post('http://localhost:5001/api/farms', farmData, { headers: { 'x-auth-token': token } });
      const createdFarm = created.data;
      // add to list immediately
      setFarms(prev => [createdFarm, ...prev]);
      setNewFarm({ farmName: '', location: '', size: '' });
      setCreating(false);
      setSubmitting(false);
      // navigate to the new farm detail so user sees it
      navigate(`/dashboard/farms/${createdFarm._id}`);
    } catch (err) {
      console.error('Could not create farm', err);
      alert(err.response?.data?.msg || 'Error creating farm');
      setSubmitting(false);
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
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          .farm-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            animation: slideIn 0.5s ease-out;
            animation-fill-mode: both;
          }
          .farm-card:hover {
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
        }}>🌾 Your Farms</h2>
        <p style={{
          color: '#64748b',
          fontSize: '1.1rem',
          margin: 0
        }}>Manage and monitor your agricultural properties</p>
      </div>
      <div style={{ marginBottom: 20 }}>
        {!creating ? (
          <button onClick={() => setCreating(true)} style={{
            padding: '10px 16px',
            background: '#0ea5e9',
            color: 'white',
            border: 'none',
            borderRadius: 10,
            fontWeight: 600,
            cursor: 'pointer'
          }}>+ Create Farm</button>
        ) : (
          <form onSubmit={createFarm} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              placeholder="Name"
              value={newFarm.farmName}
              onChange={e => setNewFarm(prev => ({ ...prev, farmName: e.target.value }))}
              required
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                borderRadius: 8,
                fontSize: '14px'
              }}
            />
            <input
              placeholder="Location"
              value={newFarm.location}
              onChange={e => setNewFarm(prev => ({ ...prev, location: e.target.value }))}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                borderRadius: 8,
                fontSize: '14px'
              }}
            />
            <input
              placeholder="Size"
              type="number"
              min="0"
              step="any"
              value={newFarm.size}
              onChange={e => setNewFarm(prev => ({ ...prev, size: e.target.value }))}
              style={{
                padding: '8px 12px',
                border: '1px solid #ddd',
                borderRadius: 8,
                fontSize: '14px'
              }}
            />
            <button type="submit" disabled={submitting} style={{
              padding: '8px 16px',
              background: submitting ? '#ccc' : '#0ea5e9',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
              cursor: submitting ? 'not-allowed' : 'pointer'
            }}>{submitting ? 'Creating...' : 'Save'}</button>
            <button type="button" onClick={() => { setCreating(false); setNewFarm({ farmName: '', location: '', size: '' }); }} style={{
              padding: '8px 16px',
              background: '#ccc',
              color: 'black',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer'
            }}>Cancel</button>
          </form>
        )}
      </div>
      {loading ? (
        <div style={{
          textAlign: 'center',
          padding: '60px',
          animation: 'pulse 1.5s infinite'
        }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '20px'
          }}>🌱</div>
          <div style={{
            color: '#64748b',
            fontSize: '1.2rem',
            fontWeight: '600'
          }}>Loading your farms...</div>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {farms.map((f, index) => (
            <div
              key={f._id}
              className="farm-card"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9))',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <Link
                to={`/dashboard/farms/${f._id}`}
                style={{
                  textDecoration: 'none',
                  color: '#1a365d',
                  fontWeight: '800',
                  fontSize: '20px',
                  display: 'block',
                  marginBottom: '12px',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = '#0ea5e9'}
                onMouseLeave={(e) => e.target.style.color = '#1a365d'}
              >
                {f.farmName}
              </Link>
              <div style={{
                fontSize: '14px',
                color: '#64748b',
                lineHeight: '1.6',
                marginBottom: '16px'
              }}>
                📍 {f.location || 'No location'}<br/>
                📏 Size: {getNumericValue(f.size) || 'N/A'} hectares<br/>
                🏗️ Blocks: {stats[f._id] ? stats[f._id].blockCount : 0}<br/>
                📡 Sensors: {stats[f._id] ? stats[f._id].sensorCount : 0}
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
                  Click to manage
                </span>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: stats[f._id] && stats[f._id].sensorCount > 0 ? '#10b981' : '#f59e0b'
                }}></div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{
        marginTop: '40px',
        textAlign: 'center',
        animation: 'fadeInUp 1s ease-out'
      }}>
        <Link
          to="/dashboard"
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
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
