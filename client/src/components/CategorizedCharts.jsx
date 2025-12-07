import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function CategorizedCharts({ sensorData }) {
    const [activeChart, setActiveChart] = useState('environmental');

    // Define chart categories
    const chartCategories = {
        environmental: {
            title: '🌍 Environmental Sensors',
            sensors: ['temperature', 'humidity', 'pressure'],
            colors: [
                { border: 'rgb(255, 99, 132)', background: 'rgba(255, 99, 132, 0.5)' },
                { border: 'rgb(54, 162, 235)', background: 'rgba(54, 162, 235, 0.5)' },
                { border: 'rgb(75, 192, 192)', background: 'rgba(75, 192, 192, 0.5)' }
            ]
        },
        soil: {
            title: '🌱 Soil & Plant Health',
            sensors: ['soil_moisture', 'ph'],
            colors: [
                { border: 'rgb(255, 205, 86)', background: 'rgba(255, 205, 86, 0.5)' },
                { border: 'rgb(153, 102, 255)', background: 'rgba(153, 102, 255, 0.5)' }
            ]
        },
        light: {
            title: '☀️ Light & Energy',
            sensors: ['light'],
            colors: [
                { border: 'rgb(255, 159, 64)', background: 'rgba(255, 159, 64, 0.5)' }
            ]
        }
    };

    // Get sensor labels mapping
    const sensorLabels = {
        temperature: 'Temperature (°C)',
        humidity: 'Humidity (%)',
        pressure: 'Atmospheric Pressure (hPa)',
        soil_moisture: 'Soil Moisture (%)',
        ph: 'pH Level',
        light: 'Light Intensity (lux)'
    };

    // Create chart data for the active category
    const createChartData = (category) => {
        console.log('Creating chart data for category:', category);
        console.log('All sensor data:', sensorData);
        
        const categoryConfig = chartCategories[category];
        const datasets = categoryConfig.sensors.map((sensorType, index) => {
            const color = categoryConfig.colors[index % categoryConfig.colors.length];
            
            // Filter sensor data - handle both nested sensor object and direct properties
            // Also handle variations like 'soil_moisture', 'soilmoisture', 'soil moisture', 'light intensity'
            const sensorDataFiltered = sensorData
                .filter(d => {
                    const type = (d.sensor?.sensorType || d.sensorType || '').toLowerCase();
                    const targetType = sensorType.toLowerCase();
                    
                    // Normalize both strings by removing underscores, spaces, and hyphens
                    const normalizedType = type.replace(/[_\s-]/g, '');
                    const normalizedTarget = targetType.replace(/[_\s-]/g, '');
                    
                    // Match if exact match OR if the data type starts with/contains the target type
                    const match = normalizedType === normalizedTarget || 
                                  normalizedType.startsWith(normalizedTarget) ||
                                  normalizedTarget.startsWith(normalizedType);
                    if (match) {
                        console.log(`✅ Matched sensor type "${sensorType}" with data type "${type}":`, d);
                    }
                    return match;
                })
                .slice(0, 20)
                .reverse();
            
            console.log(`Filtered ${sensorType} data:`, sensorDataFiltered);
                
            return {
                label: sensorLabels[sensorType],
                data: sensorDataFiltered.map(d => d.value),
                borderColor: color.border,
                backgroundColor: color.background,
                tension: 0.4,
                fill: false,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: color.border,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                showLine: true,
                borderWidth: 3,
            };
        });

        // Use the first sensor type that has data for labels
        let labels = [];
        for (const sensorType of categoryConfig.sensors) {
            labels = sensorData
                .filter(d => {
                    const type = (d.sensor?.sensorType || d.sensorType || '').toLowerCase();
                    const targetType = sensorType.toLowerCase();
                    
                    // Normalize both strings by removing underscores, spaces, and hyphens
                    const normalizedType = type.replace(/[_\s-]/g, '');
                    const normalizedTarget = targetType.replace(/[_\s-]/g, '');
                    
                    // Match if exact match OR if the data type starts with/contains the target type
                    return normalizedType === normalizedTarget || 
                           normalizedType.startsWith(normalizedTarget) ||
                           normalizedTarget.startsWith(normalizedType);
                })
                .slice(0, 20)
                .map(d => new Date(d.timestamp).toLocaleTimeString())
                .reverse();
            
            if (labels.length > 0) break; // Found data, use these labels
        }
        
        // If still no labels, create generic ones based on data length
        if (labels.length === 0 && sensorData.length > 0) {
            labels = sensorData.slice(0, 20).map((_, i) => `Point ${i + 1}`);
        }
        
        console.log('Chart labels:', labels);
        console.log('Chart datasets:', datasets);

        return {
            labels: labels.length > 0 ? labels : ['No data'],
            datasets: datasets,
        };
    };

    const chartData = createChartData(activeChart);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                position: 'top',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        size: 12,
                        weight: '600'
                    }
                }
            },
            title: { 
                display: true, 
                text: chartCategories[activeChart].title,
                font: {
                    size: 18,
                    weight: 'bold'
                },
                color: '#333'
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grace: '5%',
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 11
                    }
                }
            },
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 11
                    }
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index'
        },
        elements: {
            line: {
                borderWidth: 3
            }
        }
    };

    const buttonStyle = (isActive) => ({
        padding: '12px 24px',
        border: 'none',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: isActive 
            ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
            : 'rgba(255, 255, 255, 0.2)',
        color: isActive ? 'white' : '#333',
        boxShadow: isActive 
            ? '0 4px 15px rgba(79, 172, 254, 0.4)'
            : '0 2px 8px rgba(0, 0, 0, 0.1)',
        transform: isActive ? 'translateY(-2px)' : 'translateY(0)'
    });

    return (
        <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
            {/* Chart Navigation Buttons */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '15px',
                marginBottom: '30px',
                flexWrap: 'wrap'
            }}>
                {Object.entries(chartCategories).map(([key, category]) => (
                    <button
                        key={key}
                        onClick={() => setActiveChart(key)}
                        style={buttonStyle(activeChart === key)}
                        onMouseEnter={(e) => {
                            if (activeChart !== key) {
                                e.target.style.transform = 'translateY(-1px)';
                                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeChart !== key) {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                            }
                        }}
                    >
                        {category.title}
                    </button>
                ))}
            </div>

            {/* Chart Container */}
            <div style={{
                height: '400px',
                position: 'relative',
                animation: 'fadeIn 0.5s ease-in-out'
            }}>
                {sensorData.length > 0 ? (
                    (() => {
                        // Check if current category has any data
                        const hasData = chartData.datasets.some(ds => ds.data.length > 0);
                        const expectedTypes = chartCategories[activeChart].sensors;
                        const availableTypes = [...new Set(sensorData.map(d => 
                            (d.sensor?.sensorType || d.sensorType || '').toLowerCase()
                        ))];
                        
                        if (!hasData) {
                            return (
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    height: '100%',
                                    color: '#666',
                                    fontSize: '14px',
                                    textAlign: 'center',
                                    padding: '20px'
                                }}>
                                    <div style={{ fontSize: '48px', marginBottom: '15px' }}>📊</div>
                                    <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
                                        No data for {chartCategories[activeChart].title}
                                    </div>
                                    <div style={{ marginBottom: '10px' }}>
                                        Expected sensor types: <strong>{expectedTypes.join(', ')}</strong>
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#999' }}>
                                        Available in your data: {availableTypes.length > 0 ? availableTypes.join(', ') : 'none'}
                                    </div>
                                    <div style={{ marginTop: '15px', fontSize: '13px', color: '#0ea5e9' }}>
                                        💡 Add sensor readings with matching types to see charts
                                    </div>
                                </div>
                            );
                        }
                        return <Line options={options} data={chartData} />;
                    })()
                ) : (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        color: '#666',
                        fontSize: '16px',
                        textAlign: 'center'
                    }}>
                        📊 No sensor data available yet. Add some readings above to see the charts!
                    </div>
                )}
            </div>

            {/* Chart Info */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                background: 'rgba(79, 172, 254, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(79, 172, 254, 0.2)'
            }}>
                <p style={{
                    margin: 0,
                    fontSize: '14px',
                    color: '#555',
                    textAlign: 'center'
                }}>
                    📈 Showing the latest 20 readings for {chartCategories[activeChart].title.toLowerCase()}
                </p>
            </div>
        </div>
    );
}

export default CategorizedCharts;