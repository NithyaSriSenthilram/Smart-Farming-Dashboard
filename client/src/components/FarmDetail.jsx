import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import io from 'socket.io-client';

export default function FarmDetail() {
  const { id } = useParams();
  const [farm, setFarm] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [blockStats, setBlockStats] = useState({});
  const [creating, setCreating] = useState(false);
  const [newBlock, setNewBlock] = useState({ blockName: '', description: '' });
  const [newSensors, setNewSensors] = useState([{ sensorName: '', sensorType: '', unit: '' }]);
  const blocksRef = useRef([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        const resFarm = await axios.get(`http://localhost:5000/api/farms`, { headers: { 'x-auth-token': token } });
        const found = resFarm.data.find(f => f._id === id);
        setFarm(found);
        const resBlocks = await axios.get(`http://localhost:5000/api/fieldblocks?farm=${id}`, { headers: { 'x-auth-token': token } });
        const blocksData = resBlocks.data || [];
        setBlocks(blocksData);
        blocksRef.current = blocksData;
        // for each block, fetch sensor count and latest reading
        const stats = {};
        await Promise.all(blocksData.map(async (b) => {
          console.log('Fetching sensors for block', b._id);
          try {
            const sensorsRes = await axios.get(`http://localhost:5000/api/sensors?fieldBlock=${b._id}`, { headers: { 'x-auth-token': token } });
            const sensors = sensorsRes.data || [];
            console.log('Sensors for block', b._id, sensors);
            // get last reading across sensors in block
            let last = null;
            await Promise.all(sensors.map(async (s) => {
              const lastRes = await axios.get(`http://localhost:5000/api/sensordata?sensorId=${s._id}&limit=1`, { headers: { 'x-auth-token': token } });
              if (Array.isArray(lastRes.data) && lastRes.data.length) {
                const lr = lastRes.data[0];
                if (!last || new Date(lr.timestamp) > new Date(last.timestamp)) last = lr;
              }
            }));
            stats[b._id] = { sensorCount: sensors.length, lastReading: last };
          } catch (err) {
            console.error('Error fetching sensors for block', b._id, err);
              stats[b._id] = { sensorCount: 0, lastReading: null };
            }
        }));
        setBlockStats(stats);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();

    // socket for real-time updates
    const socket = io('http://localhost:5000');
    socket.on('sensordata', (data) => {
      // data is populated SensorData
      const sensorBlock = data.sensor.fieldBlock;
      if (blocksRef.current.some(b => b._id === sensorBlock)) {
        setBlockStats(prev => {
          const current = prev[sensorBlock] || { sensorCount: 0, lastReading: null };
          const isNewer = !current.lastReading || new Date(data.timestamp) > new Date(current.lastReading.timestamp);
          const newLast = isNewer ? data : current.lastReading;
          return { ...prev, [sensorBlock]: { ...current, lastReading: newLast } };
        });
      }
    });

    return () => socket.disconnect();
  }, [id]);

  const addSensor = () => {
    setNewSensors(prev => [...prev, { sensorName: '', sensorType: '', unit: '' }]);
  };

  const removeSensor = (index) => {
    if (newSensors.length > 1) {
      setNewSensors(prev => prev.filter((_, i) => i !== index));
    } else {
      alert('At least one sensor is required for each field block');
    }
  };

  const updateSensor = (index, field, value) => {
    setNewSensors(prev => prev.map((sensor, i) =>
      i === index ? { ...sensor, [field]: value } : sensor
    ));
  };

  const createBlock = async (e) => {
    e.preventDefault();

    // Validate that at least one complete sensor is provided
    const validSensors = newSensors.filter(sensor =>
      sensor.sensorName && sensor.sensorType && sensor.unit
    );

    if (validSensors.length === 0) {
      alert('Please add at least one complete sensor (name, type, and unit are required)');
      return;
    }

    try {
      const token = localStorage.getItem('token');

      // Create the field block first
      const created = await axios.post('http://localhost:5000/api/fieldblocks', { ...newBlock, farm: id }, { headers: { 'x-auth-token': token } });
      const createdBlock = created.data;

      // Create sensors for this block
      const createdSensors = [];
      for (const sensor of validSensors) {
        try {
          const sensorRes = await axios.post('http://localhost:5000/api/sensors', {
            ...sensor,
            fieldBlock: createdBlock._id
          }, { headers: { 'x-auth-token': token } });
          createdSensors.push(sensorRes.data);
        } catch (sensorErr) {
          console.error('Error creating sensor:', sensorErr);
        }
      }

      // Update local state
      setBlocks(prev => [createdBlock, ...prev]);
      setBlockStats(prev => ({
        ...prev,
        [createdBlock._id]: {
          sensorCount: createdSensors.length,
          lastReading: null
        }
      }));

      // Reset form
      setNewBlock({ blockName: '', description: '' });
      setNewSensors([{ sensorName: '', sensorType: '', unit: '' }]);
      setCreating(false);
    } catch (err) {
      console.error('Could not create fieldblock', err);
      alert('Error creating fieldblock');
    }
  };

  if (!farm) {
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
        animation: 'fadeInUp 0.6s ease-out',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '20px'
        }}>🌱</div>
        <div style={{
          color: '#64748b',
          fontSize: '1.2rem',
          fontWeight: '600'
        }}>Loading farm details...</div>
      </div>
    );
  }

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
          .block-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            animation: slideIn 0.5s ease-out;
            animation-fill-mode: both;
          }
          .block-card:hover {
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
        }}>🏡 {farm ? farm.farmName : 'Loading Farm...'}</h2>
        <p style={{
          color: '#64748b',
          fontSize: '1.1rem',
          margin: 0
        }}>{farm ? `📍 ${farm.location || 'No location specified'}` : ''}</p>
      </div>

      <h3 style={{
        color: '#1a365d',
        marginBottom: '20px',
        fontSize: '1.8rem',
        fontWeight: '700'
      }}>Field Blocks</h3>

      <div style={{
        marginBottom: '30px',
        animation: 'slideIn 0.7s ease-out'
      }}>
        {!creating ? (
          <button
            onClick={() => setCreating(true)}
            className="btn-primary"
            style={{
              padding: '14px 24px',
              background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              fontSize: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span>+</span> Create Field Block
          </button>
        ) : (
          <form
            onSubmit={createBlock}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              background: 'rgba(255, 255, 255, 0.9)',
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              animation: 'slideIn 0.5s ease-out'
            }}
          >
            {/* Field Block Info */}
            <div style={{
              display: 'flex',
              gap: '16px',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <div style={{ flex: '1', minWidth: '200px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  color: '#374151',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>Block Name *</label>
                <input
                  placeholder="Enter block name"
                  value={newBlock.blockName}
                  onChange={e => setNewBlock(prev => ({ ...prev, blockName: e.target.value }))}
                  required
                  className="form-input"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}
                />
              </div>
              <div style={{ flex: '1', minWidth: '300px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '6px',
                  color: '#374151',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>Description</label>
                <input
                  placeholder="Enter block description"
                  value={newBlock.description}
                  onChange={e => setNewBlock(prev => ({ ...prev, description: e.target.value }))}
                  className="form-input"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}
                />
              </div>
            </div>

            {/* Sensors Section */}
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
              }}>
                <label style={{
                  color: '#374151',
                  fontWeight: '700',
                  fontSize: '16px'
                }}>Sensors *</label>
                <button
                  type="button"
                  onClick={addSensor}
                  style={{
                    padding: '8px 12px',
                    background: '#0ea5e9',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  + Add Sensor
                </button>
              </div>

              {newSensors.map((sensor, index) => (
                <div key={index} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  marginBottom: '12px',
                  padding: '16px',
                  background: 'rgba(239, 68, 68, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(239, 68, 68, 0.1)'
                }}>
                  <div style={{ flex: '1', minWidth: '150px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '4px',
                      color: '#374151',
                      fontWeight: '600',
                      fontSize: '12px'
                    }}>Sensor Name *</label>
                    <input
                      placeholder="e.g., Main Temperature Sensor"
                      value={sensor.sensorName}
                      onChange={e => updateSensor(index, 'sensorName', e.target.value)}
                      required
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                  <div style={{ flex: '1', minWidth: '150px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '4px',
                      color: '#374151',
                      fontWeight: '600',
                      fontSize: '12px'
                    }}>Sensor Type *</label>
                    <select
                      value={sensor.sensorType}
                      onChange={e => updateSensor(index, 'sensorType', e.target.value)}
                      required
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="">Select Type</option>
                      <option value="Temperature">🌡️ Temperature</option>
                      <option value="Humidity">💧 Humidity</option>
                      <option value="Soil Moisture">🌱 Soil Moisture</option>
                      <option value="pH Level">🧪 pH Level</option>
                      <option value="Light Intensity">☀️ Light Intensity</option>
                      <option value="Wind Speed">💨 Wind Speed</option>
                      <option value="Rainfall">🌧️ Rainfall</option>
                      <option value="CO2 Level">🌿 CO2 Level</option>
                      <option value="Soil Temperature">🌍 Soil Temperature</option>
                      <option value="Air Pressure">📊 Air Pressure</option>
                      <option value="UV Index">🛡️ UV Index</option>
                    </select>
                  </div>
                  <div style={{ flex: '1', minWidth: '100px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '4px',
                      color: '#374151',
                      fontWeight: '600',
                      fontSize: '12px'
                    }}>Unit *</label>
                    <input
                      placeholder="e.g., °C, %, mm"
                      value={sensor.unit}
                      onChange={e => updateSensor(index, 'unit', e.target.value)}
                      required
                      className="form-input"
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSensor(index)}
                    style={{
                      padding: '8px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      alignSelf: 'flex-end'
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                type="submit"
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
                  minWidth: '80px'
                }}
              >
                Create Block + {newSensors.filter(s => s.sensorName && s.sensorType && s.unit).length} Sensor{newSensors.filter(s => s.sensorName && s.sensorType && s.unit).length > 1 ? 's' : ''}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setNewBlock({ blockName: '', description: '' });
                  setNewSensors([{ sensorName: '', sensorType: '', unit: '' }]);
                }}
                className="btn-secondary"
                style={{
                  padding: '12px 20px',
                  background: '#f3f4f6',
                  color: '#374151',
                  border: '1px solid #d1d5db',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '600'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {blocks.map((b, index) => (
          <div
            key={b._id}
            className="block-card"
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
              to={`/dashboard/fieldblocks/${b._id}`}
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
              {b.blockName}
            </Link>
            <div style={{
              fontSize: '14px',
              color: '#64748b',
              lineHeight: '1.6',
              marginBottom: '16px'
            }}>
              📝 {b.description || 'No description'}<br/>
              📡 Sensors: {blockStats[b._id] ? blockStats[b._id].sensorCount : 0}
              {blockStats[b._id] && blockStats[b._id].lastReading ? (
                <>
                  <br/>📊 Last: {blockStats[b._id].lastReading.value} {blockStats[b._id].lastReading.unit}
                  <br/>🕒 {new Date(blockStats[b._id].lastReading.timestamp).toLocaleString()}
                </>
              ) : (
                <><br/>📊 No recent readings</>
              )}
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
                Click to manage sensors
              </span>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: blockStats[b._id] && blockStats[b._id].sensorCount > 0 ? '#10b981' : '#f59e0b'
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
