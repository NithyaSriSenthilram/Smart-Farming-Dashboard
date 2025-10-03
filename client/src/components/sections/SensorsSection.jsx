import React from 'react';
import SensorInput from '../SensorInput';

function SensorsSection({ sensorData, onDataAdded }) {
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
                    🌡️ Sensor Management
                </h1>
                <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '1.1rem',
                    margin: 0
                }}>
                    Add new sensor readings and manage your IoT devices
                </p>
            </div>

            {/* Sensor Input Form */}
            <div style={{ marginBottom: '40px' }}>
                <SensorInput onDataAdded={onDataAdded} />
            </div>

            {/* Sensor Status Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
            }}>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>📡 Connected Devices</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4CAF50' }}></div>
                        <span>Temperature Sensor - Online</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#4CAF50' }}></div>
                        <span>Humidity Sensor - Online</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#FF9800' }}></div>
                        <span>Soil Moisture - Warning</span>
                    </div>
                </div>

                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>📊 Data Statistics</h3>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ color: '#666' }}>Total Readings:</span>
                        <span style={{ fontWeight: 'bold', marginLeft: '10px' }}>{sensorData.length}</span>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ color: '#666' }}>Last Update:</span>
                        <span style={{ fontWeight: 'bold', marginLeft: '10px' }}>
                            {sensorData.length > 0 ? new Date(sensorData[0].timestamp).toLocaleString() : 'No data'}
                        </span>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ color: '#666' }}>Active Sensors:</span>
                        <span style={{ fontWeight: 'bold', marginLeft: '10px' }}>6</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SensorsSection;
