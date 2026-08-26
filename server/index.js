// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require("socket.io");
const SensorData = require('./models/SensorData');
const authRoutes = require('./routes/auth'); // Import auth routes
const authMiddleware = require('./middleware/auth'); // Import auth middleware
const Sensor = require('./models/Sensor');
const Farm = require('./models/Farm');
const FieldBlock = require('./models/FieldBlock');
const ControlDevice = require('./models/ControlDevice');
const Crop = require('./models/Crop');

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
const sensorsRoutes = require('./routes/sensors');
const farmsRoutes = require('./routes/farms');
const fieldblocksRoutes = require('./routes/fieldblocks');
const cropsRoutes = require('./routes/crops');
const fertilizerAdviceRoutes = require('./routes/fertilizerAdvice');
const pesticideAdviceRoutes = require('./routes/pesticideAdvice');
app.use('/api/sensors', sensorsRoutes);
app.use('/api/farms', farmsRoutes);
app.use('/api/fieldblocks', fieldblocksRoutes);
app.use('/api/crops', cropsRoutes);
app.use('/api/fertilizer-advice', fertilizerAdviceRoutes);
app.use('/api/pesticide-advice', pesticideAdviceRoutes);

// Endpoint for IoT devices/scripts to post data
app.post('/api/sensordata', authMiddleware, async (req, res) => {
    try {
        const { sensorId, value, unit } = req.body;
        if (!sensorId || value === undefined || !unit) {
            return res.status(400).send({ message: 'Missing required fields: sensorId, value, unit' });
        }
        // ensure sensor exists
        const sensor = await Sensor.findById(sensorId);
        if (!sensor) return res.status(404).send({ message: 'Sensor not found' });

        const newData = new SensorData({ sensor: sensor._id, value, unit });
        await newData.save();
    // populate for emitting (modern populate returns the document)
    await newData.populate({
        path: 'sensor',
        populate: {
            path: 'fieldBlock',
            populate: {
                path: 'farm'
            }
        }
    });
    const populated = newData;
        io.emit('newData', populated); // Broadcast the new data to all connected clients
        console.log('📡 New data received and broadcasted:', populated);
        res.status(201).send(populated);
    } catch (error) {
        res.status(400).send({ message: 'Error saving data', error: error.message });
    }
});

// Endpoint for the React dashboard to fetch all initial data
app.get('/api/sensordata', authMiddleware, async (req, res) => {
    try {
        const { sensorId, limit } = req.query;
        const q = sensorId ? { sensor: sensorId } : {};
        const lim = parseInt(limit || '100', 10);
        const data = await SensorData.find(q).sort({ timestamp: -1 }).limit(lim).populate({
            path: 'sensor',
            populate: {
                path: 'fieldBlock',
                populate: {
                    path: 'farm'
                }
            }
        });
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send({ message: 'Error fetching data', error: error.message });
    }
});

// --- START THE SERVER ---
const PORT = 5001;
server.listen(PORT, () => console.log(`🚀 Server is listening on port ${PORT}`));