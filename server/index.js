require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const server = http.createServer(app);

// Socket.IO (только для локального окружения)
let io;
const isVercel = process.env.VERCEL === '1';

if (!isVercel) {
  const socketIO = require('socket.io');
  const socketHandler = require('./socket');
  
  io = socketIO(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });
  
  socketHandler(io);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/matching', require('./routes/matching'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/anniversary', require('./routes/anniversary'));
app.use('/api/wishlist', require('./routes/wishlist'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'LoveMessenger Server is running! 💕',
    environment: process.env.NODE_ENV || 'development',
    socketIO: !isVercel ? 'enabled' : 'disabled (Vercel environment)'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'LoveMessenger API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth/*',
      user: '/api/user/*',
      matching: '/api/matching/*',
      chat: '/api/chat/*',
      anniversary: '/api/anniversary/*',
      wishlist: '/api/wishlist/*'
    }
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Database sync and server start
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully!');

    // Sync models (alter in development, false in production)
    const syncOptions = process.env.NODE_ENV === 'production' 
      ? { alter: false } 
      : { alter: true };
    
    await sequelize.sync(syncOptions);
    console.log('✅ Database models synchronized!');

    // Only start server if not in Vercel serverless environment
    if (!isVercel) {
      server.listen(PORT, () => {
        console.log(`💕 LoveMessenger Server is running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    if (!isVercel) {
      process.exit(1);
    }
  }
}

// Initialize database connection
startServer();

// Export for Vercel serverless
module.exports = app;

