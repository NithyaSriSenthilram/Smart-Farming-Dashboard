// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require("socket.io");
const SensorData = require('./models/SensorData');
const authRoutes = require('./routes/auth'); // Import auth routes
const authMiddleware = require('./middleware/auth'); // Import auth middleware

const app = express();
app.use(cors());
app.use(express.json());

// --- MONGODB CONNECTION ---
mongoose.connect('mongodb://localhost:27017/iot_dashboard')
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// --- SOCKET.IO SETUP ---
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Your Vite/React app's address
        methods: ["GET", "POST"]
    }
});

// --- API ENDPOINTS ---
app.use('/api/auth', authRoutes);
// Endpoint for IoT devices/scripts to post data
app.post('/api/sensordata', authMiddleware, async (req, res) => {
    try {
        const { sensorType, value, unit } = req.body;
        if (!sensorType || value === undefined || !unit) {
            return res.status(400).send({ message: 'Missing required fields: sensorType, value, unit' });
        }
        const newData = new SensorData({ sensorType, value, unit });
        await newData.save();
        io.emit('newData', newData); // Broadcast the new data to all connected clients
        console.log('📡 New data received and broadcasted:', newData);
        res.status(201).send(newData);
    } catch (error) {
        res.status(400).send({ message: 'Error saving data', error: error.message });
    }
});

// Endpoint for the React dashboard to fetch all initial data
app.get('/api/sensordata', authMiddleware, async (req, res) => {
    try {
        const data = await SensorData.find().sort({ timestamp: -1 }).limit(100); // Get latest 100 entries
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching data', error: error.message });
    }
});

// --- START THE SERVER ---
const PORT = 5000;
server.listen(PORT, () => console.log(`🚀 Server is listening on port ${PORT}`));