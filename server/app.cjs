const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db.cjs');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB if not in test environment
if (process.env.NODE_ENV !== 'test') {
  connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/cep_dashboard');
}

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

// Only start server if not in test environment
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
