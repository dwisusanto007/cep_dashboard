const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cep_dashboard', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Example route
app.get('/', (req, res) => {
  res.send('API is running');
});

// TODO: Add auth and user management routes
// Auth routes
const authRoutes = require('./routes/auth.cjs');
app.use('/api/auth', authRoutes);

// User management routes (template, bisa dikembangkan)
const User = require('./models/User.cjs');
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint untuk melihat semua user (sementara, untuk debugging/admin)
app.get('/api/users/all', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload Order CSV route
const uploadOrderRoutes = require('./routes/uploadOrder.cjs');
app.use('/api/upload-order', uploadOrderRoutes);

// Endpoint sementara untuk membuat user admin
app.post('/api/users/create-admin', async (req, res) => {
  try {
    const username = 'admin';
    const password = 'admin123';
    const role = 'admin';
    const email = 'admin@localhost';
    const existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ error: 'Admin sudah ada' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, role, email });
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
