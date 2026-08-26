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

  // Sensors are optional now
  const [newSensors, setNewSensors] = useState([{ sensorName: '', sensorType: '' }]);

  const blocksRef = useRef([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        const resFarm = await axios.get(`http://localhost:5001/api/farms`, { headers: { 'x-auth-token': token } });
        const found = resFarm.data.find(f => f._id === id);
        setFarm(found);

        const resBlocks = await axios.get(`http://localhost:5001/api/fieldblocks?farm=${id}`, { headers: { 'x-auth-token': token } });
        const blocksData = resBlocks.data || [];
        setBlocks(blocksData);
        blocksRef.current = blocksData;

        // fetch stats
        const stats = {};
        await Promise.all(blocksData.map(async (b) => {
          try {
            const sensorsRes = await axios.get(`http://localhost:5001/api/sensors?fieldBlock=${b._id}`, { headers: { 'x-auth-token': token } });
            const sensors = sensorsRes.data || [];
            let last = null;

            await Promise.all(sensors.map(async (s) => {
              const lastRes = await axios.get(`http://localhost:5001/api/sensordata?sensorId=${s._id}&limit=1`, { headers: { 'x-auth-token': token } });
              if (Array.isArray(lastRes.data) && lastRes.data.length) {
                const lr = lastRes.data[0];
                if (!last || new Date(lr.timestamp) > new Date(last.timestamp)) last = lr;
              }
            }));

            stats[b._id] = { sensorCount: sensors.length, lastReading: last };
          } catch {
            stats[b._id] = { sensorCount: 0, lastReading: null };
          }
        }));

        setBlockStats(stats);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();

    // socket
    const socket = io('http://localhost:5001');
    socket.on('sensordata', (data) => {
      const sensorBlock = data.sensor.fieldBlock;
      if (blocksRef.current.some(b => b._id === sensorBlock)) {
        setBlockStats(prev => {
          const current = prev[sensorBlock] || { sensorCount: 0, lastReading: null };
          const isNewer = !current.lastReading || new Date(data.timestamp) > new Date(current.lastReading.timestamp);
          return { ...prev, [sensorBlock]: { ...current, lastReading: isNewer ? data : current.lastReading } };
        });
      }
    });

    return () => socket.disconnect();
  }, [id]);

  const addSensor = () => {
    setNewSensors(prev => [...prev, { sensorName: '', sensorType: '' }]);
  };

  // CHANGE #1 — allow deleting all sensors
  const removeSensor = (index) => {
    setNewSensors(prev => prev.filter((_, i) => i !== index));
  };

  const updateSensor = (index, field, value) => {
    setNewSensors(prev => prev.map((sensor, i) =>
      i === index ? { ...sensor, [field]: value } : sensor
    ));
  };

  const createBlock = async (e) => {
    e.preventDefault();

    // CHANGE #2 — sensors optional
    const validSensors = newSensors.filter(
      sensor => sensor.sensorName && sensor.sensorType
    );

    try {
      const token = localStorage.getItem('token');

      // create field block
      const created = await axios.post(
        'http://localhost:5001/api/fieldblocks',
        { ...newBlock, farm: id },
        { headers: { 'x-auth-token': token } }
      );

      const createdBlock = created.data;
      const createdSensors = [];

      // create sensors only if provided
      for (const sensor of validSensors) {
        try {
          const sensorRes = await axios.post(
            'http://localhost:5001/api/sensors',
            { ...sensor, fieldBlock: createdBlock._id },
            { headers: { 'x-auth-token': token } }
          );
          createdSensors.push(sensorRes.data);
        } catch (sensorErr) {
          console.error('Error creating sensor:', sensorErr);
        }
      }

      setBlocks(prev => [createdBlock, ...prev]);
      setBlockStats(prev => ({
        ...prev,
        [createdBlock._id]: {
          sensorCount: createdSensors.length,
          lastReading: null
        }
      }));

      // reset
      setNewBlock({ blockName: '', description: '' });
      setNewSensors([{ sensorName: '', sensorType: '' }]);
      setCreating(false);
    } catch (err) {
      console.error('Could not create fieldblock', err);
      alert('Error creating fieldblock');
    }
  };

  if (!farm) return <div>Loading...</div>;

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
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: '800' }}>
        {farm.farmName}
      </h2>

      {/* Create Block Section */}
      {!creating ? (
        <button
          onClick={() => setCreating(true)}
          style={{
            padding: '14px 24px',
            background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontWeight: '700'
          }}
        >
          + Create Field Block
        </button>
      ) : (
        <form onSubmit={createBlock} style={{ marginTop: '20px' }}>
          <h3>Create Field Block</h3>

          <input
            placeholder="Block Name *"
            value={newBlock.blockName}
            onChange={e => setNewBlock(prev => ({ ...prev, blockName: e.target.value }))}
            required
            style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
          />

          <input
            placeholder="Description"
            value={newBlock.description}
            onChange={e => setNewBlock(prev => ({ ...prev, description: e.target.value }))}
            style={{ padding: '10px', width: '100%', marginBottom: '20px' }}
          />

          <h4>Sensors (Optional)</h4>

          {newSensors.map((sensor, index) => (
            <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              
              {/* CHANGE #3 — removed "required" */}
              <input
                placeholder="Sensor Name"
                value={sensor.sensorName}
                onChange={e => updateSensor(index, 'sensorName', e.target.value)}
                style={{ padding: '8px', flex: 1 }}
              />

              <select
                value={sensor.sensorType}
                onChange={e => updateSensor(index, 'sensorType', e.target.value)}
                style={{ padding: '8px', flex: 1 }}
              >
                <option value="">Select Type</option>
                <option value="Temperature">Temperature</option>
                <option value="Humidity">Humidity</option>
                <option value="Soil Moisture">Soil Moisture</option>
                <option value="pH Level">pH Level</option>
                <option value="Light Intensity">Light</option>
              </select>

              <button type="button" onClick={() => removeSensor(index)}>
                ✕
              </button>
            </div>
          ))}

          <button type="button" onClick={addSensor}>+ Add Sensor</button>

          <div style={{ marginTop: '20px' }}>
            <button type="submit" style={{ padding: '10px 20px' }}>
              Create Block
            </button>
            <button
              type="button"
              onClick={() => { setCreating(false); setNewSensors([{ sensorName: '', sensorType: '' }]); }}
              style={{ marginLeft: '10px', padding: '10px 20px' }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <hr />

      {/* Block List */}
      <h3>Field Blocks</h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {blocks.map(b => (
          <div key={b._id} style={{ padding: '20px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <Link to={`/dashboard/fieldblocks/${b._id}`} style={{ fontSize: '20px', fontWeight: '700' }}>
              {b.blockName}
            </Link>

            <p>Sensors: {blockStats[b._id]?.sensorCount || 0}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
