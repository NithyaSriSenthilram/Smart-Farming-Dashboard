// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import DashboardLayout from './DashboardLayout';
import OverviewSection from './sections/OverviewSection';
import SensorsSection from './sections/SensorsSection';
import AnalyticsSection from './sections/AnalyticsSection'; 

// Connect to the backend server
const socket = io('http://localhost:5000');

function Dashboard() {
    const [sensorData, setSensorData] = useState([]);
    const [activeSection, setActiveSection] = useState('overview');

    // This single useEffect handles all side effects
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Set up headers for authenticated requests
            const config = {
                headers: {
                    'x-auth-token': token
                }
            };
            // Fetch initial data with the token
            axios.get('http://localhost:5000/api/sensordata', config)
                .then(response => {
                    setSensorData(response.data);
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                    // Optional: Handle token expiration, e.g., log out user
                });
        }

        // --- ADDED THIS BACK ---
        // Listen for real-time updates from the server
        socket.on('newData', (newData) => {
            console.log('Received new data:', newData);
            // Add new data to the beginning of the array to show it at the top
            setSensorData(prevData => [newData, ...prevData]);
        });

        // --- CORRECTED CLEANUP ---
        // Clean up the socket connection when the component unmounts
        return () => {
            socket.disconnect();
        };
    }, []); // The empty array ensures this effect runs only once on mount

    // Handle new sensor data from manual input
    const handleNewSensorData = (newData) => {
        setSensorData(prevData => [newData, ...prevData]);
    };

    // Render the active section
    const renderActiveSection = () => {
        switch (activeSection) {
            case 'overview':
                return <OverviewSection sensorData={sensorData} />;
            case 'sensors':
                return <SensorsSection sensorData={sensorData} onDataAdded={handleNewSensorData} />;
            case 'analytics':
                return <AnalyticsSection sensorData={sensorData} />;
            default:
                return <OverviewSection sensorData={sensorData} />;
        }
    };

    return (
        <DashboardLayout 
            activeSection={activeSection} 
            onSectionChange={setActiveSection}
        >
            {renderActiveSection()}
        </DashboardLayout>
    );
}

export default Dashboard;