import React, { useState } from 'react';
import axios from 'axios';

function SensorInput({ onDataAdded }) {
    const [formData, setFormData] = useState({
        sensorType: 'temperature',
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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Auto-update unit when sensor type changes
        if (name === 'sensorType') {
            const selectedSensor = sensorTypes.find(s => s.value === value);
            if (selectedSensor) {
                setFormData(prev => ({
                    ...prev,
                    unit: selectedSensor.unit
                }));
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
            const config = {
                headers: {
                    'x-auth-token': token,
                    'Content-Type': 'application/json'
                }
            };

            const sensorData = {
                sensorType: formData.sensorType,
                value: parseFloat(formData.value),
                unit: formData.unit
            };

            const response = await axios.post('http://localhost:5000/api/sensordata', sensorData, config);
            
            // Reset form
            setFormData({
                sensorType: 'temperature',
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
                        Sensor Type
                    </label>
                    <select
                        name="sensorType"
                        value={formData.sensorType}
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
                        {sensorTypes.map(sensor => (
                            <option key={sensor.value} value={sensor.value}>
                                {sensor.label}
                            </option>
                        ))}
                    </select>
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
