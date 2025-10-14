const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Farm = require('../models/Farm');
const FieldBlock = require('../models/FieldBlock');
const Sensor = require('../models/Sensor');

async function seed() {
  await mongoose.connect('mongodb://localhost:27017/iot_dashboard');
  console.log('Connected to MongoDB');

  // create user
  const username = 'testuser';
  const password = 'testpass';
  let user = await User.findOne({ username });
  if (!user) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user = new User({ username, passwordHash: hash, email: 'test@example.com' });
    await user.save();
    console.log('Created user', username);
  } else {
    console.log('User exists', username);
  }

  // create farm
  let farm = await Farm.findOne({ farmName: 'Demo Farm' });
  if (!farm) {
    farm = new Farm({ farmName: 'Demo Farm', location: 'Demo Location', size: 10, owner: user._id });
    await farm.save();
    console.log('Created farm Demo Farm');
  }

  // create fieldblock
  let block = await FieldBlock.findOne({ blockName: 'Block A', farm: farm._id });
  if (!block) {
    block = new FieldBlock({ blockName: 'Block A', farm: farm._id });
    await block.save();
    console.log('Created FieldBlock Block A');
  }

  // create sensor
  let sensor = await Sensor.findOne({ sensorType: 'temperature', fieldBlock: block._id });
  if (!sensor) {
    sensor = new Sensor({ sensorType: 'temperature', installationDate: new Date(), status: 'active', fieldBlock: block._id, farm: farm._id });
    await sensor.save();
    console.log('Created sensor temperature');
  }

  console.log('SEED complete. Credentials: testuser / testpass');
  process.exit();
}

seed().catch(err => { console.error(err); process.exit(1); });
