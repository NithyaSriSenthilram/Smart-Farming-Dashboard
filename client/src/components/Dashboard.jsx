// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import DashboardLayout from './DashboardLayout';
import { Link, useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import OverviewSection from './sections/OverviewSection';
import AnalyticsSection from './sections/AnalyticsSection';
import CropsSection from './sections/CropsSection';
import FarmList from './FarmList';
import FarmDetail from './FarmDetail';
import FieldBlockDetail from './FieldBlockDetail';
import Chatbot from './Chatbot';
import FertilizerAdvisor from './FertilizerAdvisor';
import PesticideAdvisor from './PesticideAdvisor';

// Connect to the backend server
const socket = io('http://localhost:5001');

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();
    const [sensorData, setSensorData] = useState([]);
    const [farms, setFarms] = useState([]);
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
            axios.get('http://localhost:5001/api/sensordata', config)
                .then(response => {
                    setSensorData(response.data);
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                    // Optional: Handle token expiration, e.g., log out user
                });
            // Fetch farms
            axios.get('http://localhost:5001/api/farms', config)
                .then(response => {
                    setFarms(response.data);
                })
                .catch(error => {
                    console.error('Error fetching farms:', error);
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

    const getActiveSection = () => {
        if (location.pathname.startsWith('/dashboard/farms') || location.pathname.startsWith('/dashboard/fieldblocks')) return 'farms';
        if (location.pathname === '/dashboard/fertilizer-advisor') return 'fertilizer';
        if (location.pathname === '/dashboard/pesticide-advisor') return 'pesticide';
        return activeSection;
    };

    const handleSectionChange = (section) => {
        setActiveSection(section);
        if (section === 'farms') {
            navigate('/dashboard/farms');
        } else if (section === 'fertilizer') {
            navigate('/dashboard/fertilizer-advisor');
        } else if (section === 'pesticide') {
            navigate('/dashboard/pesticide-advisor');
        } else {
            navigate('/dashboard');
        }
    };

    // Render the active section
    const renderActiveSection = () => {
        switch (getActiveSection()) {
            case 'overview':
                return <OverviewSection sensorData={sensorData} farms={farms} />;
            case 'crops':
                return <CropsSection farms={farms} />;
            case 'analytics':
                return <AnalyticsSection sensorData={sensorData} farms={farms} />;
            default:
                return <OverviewSection sensorData={sensorData} farms={farms} />;
        }
    };

    return (
        <>
            <DashboardLayout 
                activeSection={getActiveSection()} 
                onSectionChange={handleSectionChange}
            >
                <Routes>
                <Route path="/" element={<div><div style={{ marginBottom: 20 }}><Link to="/dashboard/farms" style={{
                    display: 'inline-block',
                    padding: '10px 16px',
                    background: '#0ea5e9',
                    color: 'white',
                    borderRadius: 10,
                    fontWeight: 700,
                    textDecoration: 'none'
                }}>Manage Farms</Link></div>{renderActiveSection()}</div>} />
                <Route path="/farms" element={<FarmList />} />
                <Route path="/farms/:id" element={<FarmDetail />} />
                <Route path="/fieldblocks/:id" element={<FieldBlockDetail />} />
                <Route path="/fertilizer-advisor" element={<FertilizerAdvisor />} />
                <Route path="/pesticide-advisor" element={<PesticideAdvisor />} />
                </Routes>
            </DashboardLayout>
            
            {/* Floating Chatbot */}
            <Chatbot sensorData={sensorData} farms={farms} />
        </>
    );
}

export default Dashboard;