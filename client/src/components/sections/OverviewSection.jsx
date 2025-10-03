import React from 'react';
import SensorCard from '../SensorCard';

function OverviewSection({ sensorData }) {
    const getLatestReading = (sensorType) => {
        const reading = sensorData.find(d => d.sensorType === sensorType);
        return reading ? { value: reading.value, time: new Date(reading.timestamp).toLocaleTimeString() } : { value: null, time: 'N/A' };
    };

    const tempReading = getLatestReading('temperature');
    const humidityReading = getLatestReading('humidity');
    const moistureReading = getLatestReading('soil_moisture');
    const lightReading = getLatestReading('light');
    const phReading = getLatestReading('ph');
    const pressureReading = getLatestReading('pressure');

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
                    📊 Farm Overview
                </h1>
                <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '1.1rem',
                    margin: 0
                }}>
                    Real-time monitoring of your smart farming environment
                </p>
            </div>

            {/* Quick Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
            }}>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🌡️ Temperature</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4facfe' }}>
                        {tempReading.value || 'N/A'}°C
                    </div>
                </div>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>💧 Humidity</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4facfe' }}>
                        {humidityReading.value || 'N/A'}%
                    </div>
                </div>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🌱 Soil Moisture</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4facfe' }}>
                        {moistureReading.value || 'N/A'}%
                    </div>
                </div>
            </div>

            {/* All Sensor Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '20px'
            }}>
                <SensorCard title="🌡️ Temperature" value={tempReading.value} unit="°C" time={tempReading.time} />
                <SensorCard title="💧 Humidity" value={humidityReading.value} unit="%" time={humidityReading.time} />
                <SensorCard title="🌱 Soil Moisture" value={moistureReading.value} unit="%" time={moistureReading.time} />
                <SensorCard title="☀️ Light Intensity" value={lightReading.value} unit="lux" time={lightReading.time} />
                <SensorCard title="🧪 pH Level" value={phReading.value} unit="pH" time={phReading.time} />
                <SensorCard title="🌬️ Atmospheric Pressure" value={pressureReading.value} unit="hPa" time={pressureReading.time} />
            </div>
        </div>
    );
}

export default OverviewSection;
