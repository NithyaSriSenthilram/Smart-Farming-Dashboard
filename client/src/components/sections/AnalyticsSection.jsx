import React from 'react';
import CategorizedCharts from '../CategorizedCharts';

function AnalyticsSection({ sensorData, farms }) {
    // Group sensorData by farm
    const farmDataMap = {};
    sensorData.forEach(data => {
        const farm = data.sensor?.fieldBlock?.farm;
        if (farm && farm._id && farm.farmName) {
            const farmId = farm._id;
            if (!farmDataMap[farmId]) {
                farmDataMap[farmId] = [];
            }
            farmDataMap[farmId].push(data);
        }
    });

    const farmsWithData = farms.map(farm => ({
        ...farm,
        data: farmDataMap[farm._id] || []
    }));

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
                    Advanced data analysis and trend visualization by farm
                </p>
            </div>

            {farmsWithData.map(farm => (
                <div key={farm._id} style={{ marginBottom: '40px' }}>
                    <h2 style={{ color: 'white', marginBottom: '20px' }}>🏡 {farm.farmName}</h2>
                    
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
                                {farm.data.length}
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
                                {farm.data.filter(d => d.sensor?.sensorType === 'temperature').length > 0 
                                    ? Math.round(farm.data.filter(d => d.sensor?.sensorType === 'temperature').reduce((sum, d) => sum + d.value, 0) / farm.data.filter(d => d.sensor?.sensorType === 'temperature').length)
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
                                {farm.data.filter(d => d.sensor?.sensorType === 'humidity').length > 0 
                                    ? Math.round(farm.data.filter(d => d.sensor?.sensorType === 'humidity').reduce((sum, d) => sum + d.value, 0) / farm.data.filter(d => d.sensor?.sensorType === 'humidity').length)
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
                                {farm.data.filter(d => d.sensor?.sensorType === 'soil_moisture').length > 0 
                                    ? (() => {
                                        const avgMoisture = farm.data.filter(d => d.sensor?.sensorType === 'soil_moisture').reduce((sum, d) => sum + d.value, 0) / farm.data.filter(d => d.sensor?.sensorType === 'soil_moisture').length;
                                        if (avgMoisture >= 40 && avgMoisture <= 60) return 'Good';
                                        if (avgMoisture < 40) return 'Dry';
                                        return 'Wet';
                                      })()
                                    : 'N/A'}
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    {farm.data.length > 0 ? (
                        <CategorizedCharts sensorData={farm.data} />
                    ) : (
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '16px',
                            padding: '20px',
                            textAlign: 'center',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            color: '#666'
                        }}>
                            No sensor data available for charts (N/A)
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default AnalyticsSection;
