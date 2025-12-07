import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SensorInput({ onDataAdded }) {
    const [sensors, setSensors] = useState([]);
    const [loadingSensors, setLoadingSensors] = useState(true);
    const [formData, setFormData] = useState({
        sensorId: '',
        value: '',
        unit: '°C'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sensorTypes = [
        { value: 'temperature', label: '🌡️ Temperature', unit: '°C' },
        { value: 'humidity', label: '💧 Humidity', unit: '%' },
        { value: 'soil_moisture', label: '🌱 Soil Moisture', unit: '%' },
        { value: 'light', label: '☀️ Light Intensity', unit: 'lux' },
        { value: 'ph', label: '🧪 pH Level', unit: 'pH' },
        { value: 'pressure', label: '🌬️ Atmospheric Pressure', unit: 'hPa' }
    ];

    const typeToUnit = sensorTypes.reduce((acc, s) => { acc[s.value] = s.unit; return acc; }, {});

    useEffect(() => {
        const fetchSensors = async () => {
            setLoadingSensors(true);
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get('http://localhost:5001/api/sensors', config);
                if (Array.isArray(res.data) && res.data.length > 0) {
                    setSensors(res.data);
                    // default to first sensor
                    const first = res.data[0];
                    setFormData(prev => ({ ...prev, sensorId: first._id, unit: typeToUnit[first.sensorType] || prev.unit }));
                } else {
                    setSensors([]);
                }
            } catch (err) {
                console.warn('Could not fetch sensors:', err && err.message ? err.message : err);
                setSensors([]);
            } finally {
                setLoadingSensors(false);
            }
        };
        fetchSensors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Auto-update unit when selected sensor changes
        if (name === 'sensorId') {
            const selected = sensors.find(s => s._id === value);
            if (selected) {
                setFormData(prev => ({ ...prev, unit: typeToUnit[selected.sensorType] || prev.unit }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.value || isNaN(formData.value)) {
            alert('Please enter a valid numeric value');
            return;
        }

        setIsSubmitting(true);
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('You must be logged in to submit sensor data');
                setIsSubmitting(false);
                return;
            }
            const config = { headers: { 'x-auth-token': token, 'Content-Type': 'application/json' } };

            if (!formData.sensorId) {
                alert('No sensor selected. Please add a sensor in the dashboard first.');
                setIsSubmitting(false);
                return;
            }

            const sensorData = {
                sensorId: formData.sensorId,
                value: parseFloat(formData.value),
                unit: formData.unit
            };

            const response = await axios.post('http://localhost:5001/api/sensordata', sensorData, config);
            
            // Reset form
            setFormData({
                sensorId: sensors && sensors.length ? sensors[0]._id : '',
                value: '',
                unit: '°C'
            });

            // Notify parent component
            if (onDataAdded) {
                onDataAdded(response.data);
            }

            alert('Sensor data added successfully!');
        } catch (error) {
            console.error('Error adding sensor data:', error);
            alert('Error adding sensor data. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card" style={{ 
            maxWidth: '500px', 
            margin: '0 auto',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
            <h2 style={{ 
                textAlign: 'center', 
                marginBottom: '25px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: '1.8rem',
                fontWeight: '700'
            }}>
                📊 Add Sensor Reading
            </h2>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        fontWeight: '600',
                        color: '#333'
                    }}>
                        Sensor
                    </label>
                    {loadingSensors ? (
                        <div style={{ padding: '12px 16px' }}>Loading sensors...</div>
                    ) : sensors && sensors.length ? (
                        <select
                            name="sensorId"
                            value={formData.sensorId}
                            onChange={handleInputChange}
                            className="form-input"
                            style={{ 
                                width: '100%',
                                padding: '12px 16px',
                                border: '2px solid #e1e5e9',
                                borderRadius: '12px',
                                fontSize: '16px',
                                background: 'rgba(255, 255, 255, 0.8)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {sensors.map(s => (
                                <option key={s._id} value={s._id}>
                                    {`${s.sensorType} — ${s._id}`}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <div style={{ padding: '12px 16px', color: '#666' }}>
                            No sensors found. Add a sensor from the dashboard first.
                        </div>
                    )}
                </div>

                <div className="form-group">
                    <label style={{ 
                        display: 'block', 
                        marginBottom: '8px', 
                        fontWeight: '600',
                        color: '#333'
                    }}>
                        Value
                    </label>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <input
                            type="number"
                            name="value"
                            value={formData.value}
                            onChange={handleInputChange}
                            placeholder="Enter sensor value"
                            required
                            className="form-input"
                            style={{ 
                                flex: 1,
                                padding: '12px 16px',
                                border: '2px solid #e1e5e9',
                                borderRadius: '12px',
                                fontSize: '16px',
                                background: 'rgba(255, 255, 255, 0.8)',
                                transition: 'all 0.3s ease'
                            }}
                            step="0.01"
                        />
                        <span style={{ 
                            fontSize: '1.2rem',
                            fontWeight: '600',
                            color: '#667eea',
                            minWidth: '40px',
                            textAlign: 'center'
                        }}>
                            {formData.unit}
                        </span>
                    </div>
                </div>

                <button
                    type="submit"
                    className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
                    disabled={isSubmitting}
                    style={{ 
                        width: '100%', 
                        marginTop: '20px',
                        padding: '15px',
                        fontSize: '16px',
                        fontWeight: '600'
                    }}
                >
                    {isSubmitting ? 'Adding Data...' : 'Add Sensor Reading'}
                </button>
            </form>
        </div>
    );
}

export default SensorInput;
