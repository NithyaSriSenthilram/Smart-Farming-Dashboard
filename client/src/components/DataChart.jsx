// src/components/DataChart.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function DataChart({ sensorData }) {
    // Get unique sensor types from the data
    const sensorTypes = [...new Set(sensorData.map(d => d.sensorType))];
    
    // Create datasets for each sensor type
    const datasets = sensorTypes.map((sensorType, index) => {
        const colors = [
            { border: 'rgb(255, 99, 132)', background: 'rgba(255, 99, 132, 0.5)' },
            { border: 'rgb(54, 162, 235)', background: 'rgba(54, 162, 235, 0.5)' },
            { border: 'rgb(255, 205, 86)', background: 'rgba(255, 205, 86, 0.5)' },
            { border: 'rgb(75, 192, 192)', background: 'rgba(75, 192, 192, 0.5)' },
            { border: 'rgb(153, 102, 255)', background: 'rgba(153, 102, 255, 0.5)' },
            { border: 'rgb(255, 159, 64)', background: 'rgba(255, 159, 64, 0.5)' }
        ];
        
        const color = colors[index % colors.length];
        const sensorDataFiltered = sensorData
            .filter(d => d.sensorType === sensorType)
            .slice(0, 20)
            .reverse();
            
        return {
            label: `${sensorType.charAt(0).toUpperCase() + sensorType.slice(1).replace('_', ' ')}`,
            data: sensorDataFiltered.map(d => d.value),
            borderColor: color.border,
            backgroundColor: color.background,
            tension: 0.4,
        };
    });

    // Use the first sensor type for labels (or temperature if available)
    const primarySensorType = sensorTypes.includes('temperature') ? 'temperature' : sensorTypes[0];
    const labels = sensorData
        .filter(d => d.sensorType === primarySensorType)
        .slice(0, 20)
        .map(d => new Date(d.timestamp).toLocaleTimeString())
        .reverse();

    const chartData = {
        labels: labels,
        datasets: datasets,
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { 
                position: 'top',
                labels: {
                    usePointStyle: true,
                    padding: 20
                }
            },
            title: { 
                display: true, 
                text: 'Live Sensor Data Trends',
                font: {
                    size: 18,
                    weight: 'bold'
                }
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                }
            },
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index'
        }
    };

    return (
        <div style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: 'transparent',
            borderRadius: '8px'
        }}>
            {sensorData.length > 0 ? (
                <Line options={options} data={chartData} />
            ) : (
                <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: '#666',
                    fontSize: '16px'
                }}>
                    📊 No sensor data available yet. Add some readings above to see the chart!
                </div>
            )}
        </div>
    );
}

export default DataChart;
