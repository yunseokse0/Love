require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
const { sequelize } = require('./models');
const socketHandler = require('./socket');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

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

// Socket.IO
socketHandler(io);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'LoveMessenger Server is running! 💕' });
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

    // Sync models (development only - use migrations in production)
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synchronized!');

    server.listen(PORT, () => {
      console.log(`💕 LoveMessenger Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
}

startServer();

