// server/models/SensorData.js
const mongoose = require('mongoose');

const SensorDataSchema = new mongoose.Schema({
    sensorType: { 
        type: String, 
        required: true, 
        enum: ['temperature', 'humidity', 'soil_moisture', 'light', 'ph', 'pressure'] 
    },
    value: { type: Number, required: true },
    unit: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SensorData', SensorDataSchema);