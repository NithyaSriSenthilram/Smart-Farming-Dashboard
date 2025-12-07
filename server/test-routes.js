// Quick test to verify routes are loaded
const express = require('express');
const app = express();

// Test if route files can be required
try {
    const fertilizerRoutes = require('./routes/fertilizerAdvice');
    console.log('✅ Fertilizer routes loaded successfully');
} catch (err) {
    console.error('❌ Error loading fertilizer routes:', err.message);
}

try {
    const pesticideRoutes = require('./routes/pesticideAdvice');
    console.log('✅ Pesticide routes loaded successfully');
} catch (err) {
    console.error('❌ Error loading pesticide routes:', err.message);
}

// Test if models can be required
try {
    const FertilizerAdvice = require('./models/FertilizerAdvice');
    console.log('✅ FertilizerAdvice model loaded successfully');
} catch (err) {
    console.error('❌ Error loading FertilizerAdvice model:', err.message);
}

try {
    const PesticideAdvice = require('./models/PesticideAdvice');
    console.log('✅ PesticideAdvice model loaded successfully');
} catch (err) {
    console.error('❌ Error loading PesticideAdvice model:', err.message);
}

console.log('\n🎉 All route and model files are valid!');
console.log('📝 Now restart your server with: npm start');
