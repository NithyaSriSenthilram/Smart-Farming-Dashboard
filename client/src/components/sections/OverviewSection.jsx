import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SensorCard from '../SensorCard';
import { Link } from "react-router-dom";

function OverviewSection({ sensorData, farms }) {
    const [crops, setCrops] = useState([]);

    // Helper function to convert Decimal128 to number
    const getNumericValue = (value) => {
        if (!value) return null;
        if (typeof value === 'number') return value;
        if (typeof value === 'string') return parseFloat(value);
        if (value.$numberDecimal) return parseFloat(value.$numberDecimal);
        if (typeof value === 'object' && value.toString) {
            const str = value.toString();
            return str === '[object Object]' ? null : parseFloat(str);
        }
        return null;
    };

    useEffect(() => {
        fetchCrops();
    }, []);

    const fetchCrops = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'x-auth-token': token }
            };
            const response = await axios.get('http://localhost:5001/api/crops', config);
            setCrops(response.data);
        } catch (error) {
            console.error('Error fetching crops:', error);
        }
    };

    // Group sensorData by farm and calculate averages
    const farmReadings = {};
    sensorData.forEach(data => {
        const farm = data.sensor?.fieldBlock?.farm;
        if (farm && farm._id && farm.farmName) {
            const farmId = farm._id;
            if (!farmReadings[farmId]) {
                farmReadings[farmId] = {};
            }
            const sensorType = data.sensor?.sensorType || 'unknown';
            
            // Store all readings for averaging
            if (!farmReadings[farmId][sensorType]) {
                farmReadings[farmId][sensorType] = {
                    values: [],
                    units: data.unit,
                    latestTimestamp: data.timestamp
                };
            }
            farmReadings[farmId][sensorType].values.push(data.value);
            // Keep track of the most recent timestamp
            if (new Date(data.timestamp) > new Date(farmReadings[farmId][sensorType].latestTimestamp)) {
                farmReadings[farmId][sensorType].latestTimestamp = data.timestamp;
            }
        }
    });

    // Calculate averages for each sensor type
    Object.keys(farmReadings).forEach(farmId => {
        Object.keys(farmReadings[farmId]).forEach(sensorType => {
            const readings = farmReadings[farmId][sensorType];
            const avgValue = readings.values.reduce((sum, val) => sum + val, 0) / readings.values.length;
            farmReadings[farmId][sensorType] = {
                value: avgValue.toFixed(1),
                unit: readings.units,
                timestamp: readings.latestTimestamp,
                count: readings.values.length
            };
        });
    });

    // Group crops by farm
    const farmCrops = {};
    crops.forEach(crop => {
        const farmId = crop.farm?._id;
        if (farmId) {
            if (!farmCrops[farmId]) {
                farmCrops[farmId] = [];
            }
            farmCrops[farmId].push(crop);
        }
    });

    const farmsWithData = farms.map(farm => ({
        ...farm,
        readings: farmReadings[farm._id] || {},
        crops: farmCrops[farm._id] || []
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
                    🚜 Farm Control Center
                </h1>
                <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '1.1rem',
                    margin: 0
                }}>
                    Real-time monitoring of your smart farming environment by farm
                </p>
            </div>
            {/* ✅ Manage Farms Section */}
<div style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: 20,
  marginBottom: 25,
  padding: "14px 18px",
  borderRadius: 12,
  background: "linear-gradient(135deg, #0ea5e9, #2563eb)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
}}>

  {/* ✅ Left Side - Text */}
  <div style={{ color: "white" }}>
    <h3 style={{ margin: 0, fontWeight: 700 }}>Farm Management</h3>
    <p style={{ margin: 0, fontSize: 13, opacity: 0.9 }}>
      View and manage all your registered farms
    </p>
  </div>

  {/* ✅ Right Side - ONLY Manage Farms Button */}
  <Link to="/dashboard/farms" style={{
    background: "#22c55e",
    color: "white",
    padding: "10px 20px",
    borderRadius: 10,
    fontWeight: 700,
    textDecoration: "none",
    transition: "0.3s"
  }}>
    Manage Farms
  </Link>

</div>


            {farmsWithData.map(farm => (
                <div key={farm._id} style={{ marginBottom: '40px' }}>
                    <h2 style={{ color: 'white', marginBottom: '20px' }}>🏡 {farm.farmName}</h2>
                    
                    {/* Sensor Data Section */}
                    <h3 style={{ color: 'white', marginBottom: '15px', fontSize: '1.2rem', marginTop: '20px' }}>📡 Sensor Readings</h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px',
                        marginBottom: '30px'
                    }}>
                        {Object.keys(farm.readings).length > 0 ? (
                            Object.entries(farm.readings).map(([sensorType, data]) => {
                                const time = new Date(data.timestamp).toLocaleTimeString();
                                const titleSuffix = data.count > 1 ? ` (Avg of ${data.count})` : '';
                                return (
                                    <SensorCard
                                        key={sensorType}
                                        title={`${sensorType.charAt(0).toUpperCase() + sensorType.slice(1)}${titleSuffix}`}
                                        value={data.value}
                                        unit={data.unit}
                                        time={time}
                                    />
                                );
                            })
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
                                No sensor data available (N/A)
                            </div>
                        )}
                    </div>

                    {/* Crops Section */}
                    <h3 style={{ color: 'white', marginBottom: '15px', fontSize: '1.2rem' }}>🌱 Crops</h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px'
                    }}>
                        {farm.crops.length > 0 ? (
                            farm.crops.map(crop => {
                                const daysUntilHarvest = crop.harvestDate 
                                    ? Math.ceil((new Date(crop.harvestDate) - new Date()) / (1000 * 60 * 60 * 24))
                                    : null;
                                const plantedDaysAgo = crop.plantingDate
                                    ? Math.ceil((new Date() - new Date(crop.plantingDate)) / (1000 * 60 * 60 * 24))
                                    : null;
                                
                                return (
                                    <div
                                        key={crop._id}
                                        style={{
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            backdropFilter: 'blur(10px)',
                                            borderRadius: '16px',
                                            padding: '20px',
                                            border: '1px solid rgba(255, 255, 255, 0.2)',
                                            color: 'white'
                                        }}
                                    >
                                        <h4 style={{ 
                                            margin: '0 0 12px 0', 
                                            fontSize: '1.3rem',
                                            fontWeight: '600'
                                        }}>
                                            🌾 {crop.cropName}
                                        </h4>
                                        <div style={{ 
                                            fontSize: '0.9rem', 
                                            opacity: 0.95,
                                            lineHeight: '1.6'
                                        }}>
                                            {crop.plantingDate && (
                                                <p style={{ margin: '5px 0' }}>
                                                    <strong>📅 Planted:</strong> {new Date(crop.plantingDate).toLocaleDateString()}
                                                    {plantedDaysAgo !== null && ` (${plantedDaysAgo} days ago)`}
                                                </p>
                                            )}
                                            {crop.harvestDate && (
                                                <p style={{ margin: '5px 0' }}>
                                                    <strong>🗓️ Harvest:</strong> {new Date(crop.harvestDate).toLocaleDateString()}
                                                    {daysUntilHarvest !== null && (
                                                        <span style={{
                                                            marginLeft: '8px',
                                                            padding: '2px 8px',
                                                            background: daysUntilHarvest < 0 
                                                                ? 'rgba(239, 68, 68, 0.3)' 
                                                                : daysUntilHarvest < 30 
                                                                    ? 'rgba(251, 191, 36, 0.3)'
                                                                    : 'rgba(34, 197, 94, 0.3)',
                                                            borderRadius: '4px',
                                                            fontSize: '0.85rem'
                                                        }}>
                                                            {daysUntilHarvest < 0 
                                                                ? 'Overdue' 
                                                                : `${daysUntilHarvest} days`}
                                                        </span>
                                                    )}
                                                </p>
                                            )}
                                            {crop.expectedYield && (
                                                <p style={{ margin: '5px 0' }}>
                                                    <strong>📊 Expected Yield:</strong> {getNumericValue(crop.expectedYield) || 'N/A'} kg
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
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
                                No crops planted yet
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default OverviewSection;
