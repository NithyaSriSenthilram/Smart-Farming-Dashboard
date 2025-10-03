import React from 'react';
import CategorizedCharts from '../CategorizedCharts';

function AnalyticsSection({ sensorData }) {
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
                    📈 Analytics & Insights
                </h1>
                <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '1.1rem',
                    margin: 0
                }}>
                    Advanced data analysis and trend visualization
                </p>
            </div>

            {/* Analytics Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
            }}>
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📊</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Data Points</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4facfe' }}>
                        {sensorData.length}
                    </div>
                </div>

                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🌡️</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Avg Temperature</h3>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#FF6B6B' }}>
                        {sensorData.filter(d => d.sensorType === 'temperature').length > 0 
                            ? Math.round(sensorData.filter(d => d.sensorType === 'temperature').reduce((sum, d) => sum + d.value, 0) / sensorData.filter(d => d.sensorType === 'temperature').length)
                            : 'N/A'}°C
                    </div>
                </div>

                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>💧</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Avg Humidity</h3>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4ECDC4' }}>
                        {sensorData.filter(d => d.sensorType === 'humidity').length > 0 
                            ? Math.round(sensorData.filter(d => d.sensorType === 'humidity').reduce((sum, d) => sum + d.value, 0) / sensorData.filter(d => d.sensorType === 'humidity').length)
                            : 'N/A'}%
                    </div>
                </div>

                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '25px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🌱</div>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Soil Health</h3>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#45B7D1' }}>
                        {sensorData.filter(d => d.sensorType === 'soil_moisture').length > 0 
                            ? (() => {
                                const avgMoisture = sensorData.filter(d => d.sensorType === 'soil_moisture').reduce((sum, d) => sum + d.value, 0) / sensorData.filter(d => d.sensorType === 'soil_moisture').length;
                                if (avgMoisture >= 40 && avgMoisture <= 60) return 'Good';
                                if (avgMoisture < 40) return 'Dry';
                                return 'Wet';
                              })()
                            : 'N/A'}
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <CategorizedCharts sensorData={sensorData} />

        </div>
    );
}

export default AnalyticsSection;
