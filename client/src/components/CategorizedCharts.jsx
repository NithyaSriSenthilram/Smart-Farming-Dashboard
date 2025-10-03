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
        const categoryConfig = chartCategories[category];
        const datasets = categoryConfig.sensors.map((sensorType, index) => {
            const color = categoryConfig.colors[index % categoryConfig.colors.length];
            const sensorDataFiltered = sensorData
                .filter(d => d.sensorType === sensorType)
                .slice(0, 20)
                .reverse();
                
            return {
                label: sensorLabels[sensorType],
                data: sensorDataFiltered.map(d => d.value),
                borderColor: color.border,
                backgroundColor: color.background,
                tension: 0.4,
                fill: false,
                pointRadius: 4,
                pointHoverRadius: 6,
            };
        });

        // Use the first sensor type for labels (or temperature if available)
        const primarySensorType = categoryConfig.sensors.includes('temperature') ? 'temperature' : categoryConfig.sensors[0];
        const labels = sensorData
            .filter(d => d.sensorType === primarySensorType)
            .slice(0, 20)
            .map(d => new Date(d.timestamp).toLocaleTimeString())
            .reverse();

        return {
            labels: labels,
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
                beginAtZero: false,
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
                    <Line options={options} data={chartData} />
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
