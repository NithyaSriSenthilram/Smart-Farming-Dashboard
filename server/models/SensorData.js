// server/models/SensorData.js
const mongoose = require('mongoose');

const SensorDataSchema = new mongoose.Schema({
    sensor: { type: mongoose.Schema.Types.ObjectId, ref: 'Sensor', required: true },
    timestamp: { type: Date, default: Date.now },
    value: { type: Number, required: true },
    unit: { type: String, required: true, maxlength: 20 }
}, { timestamps: true });

module.exports = mongoose.model('SensorData', SensorDataSchema);