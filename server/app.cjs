const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('./config/passport.cjs');
require('dotenv').config();
const connectDB = require('./config/db.cjs');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Connect to MongoDB if not in test environment
if (process.env.NODE_ENV !== 'test') {
  connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/cep_dashboard');
}

// Example route
app.get('/', (req, res) => {
  res.send('API is running');
});

// Auth routes
const authRoutes = require('./routes/auth.cjs');
app.use('/auth', authRoutes);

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
