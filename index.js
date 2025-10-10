require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { sequelize } = require('./server/models');

const app = express();
const server = http.createServer(app);

// Socket.IO (только для локального окружения)
let io;
const isVercel = process.env.VERCEL === '1';

if (!isVercel) {
  const socketIO = require('socket.io');
  const socketHandler = require('./server/socket');
  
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
app.use('/api/auth', require('./server/routes/auth'));
app.use('/api/user', require('./server/routes/user'));
app.use('/api/matching', require('./server/routes/matching'));
app.use('/api/chat', require('./server/routes/chat'));
app.use('/api/anniversary', require('./server/routes/anniversary'));
app.use('/api/wishlist', require('./server/routes/wishlist'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'LoveMessenger Server is running! 💕',
    environment: process.env.NODE_ENV || 'development',
    socketIO: !isVercel ? 'enabled' : 'disabled (Vercel environment)'
  });
});

// Root endpoint - 웹 페이지 서빙
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ko">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>LoveMessenger 💕</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 0;
          padding: 0;
          background: linear-gradient(135deg, #FFD6E8 0%, #FFB6C1 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          text-align: center;
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(255, 182, 193, 0.3);
          max-width: 500px;
          margin: 20px;
        }
        h1 {
          color: #FF69B4;
          font-size: 2.5em;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(255, 105, 180, 0.2);
        }
        .status {
          color: #666;
          font-size: 1.2em;
          margin-bottom: 30px;
        }
        .api-info {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 10px;
          margin: 20px 0;
          text-align: left;
        }
        .api-info h3 {
          color: #FF69B4;
          margin-top: 0;
        }
        .endpoint {
          background: #e9ecef;
          padding: 8px 12px;
          border-radius: 5px;
          font-family: monospace;
          margin: 5px 0;
          font-size: 0.9em;
        }
        .emoji {
          font-size: 1.5em;
          margin: 0 10px;
        }
        .footer {
          margin-top: 30px;
          color: #999;
          font-size: 0.9em;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>💕 LoveMessenger</h1>
        <div class="status">
          <span class="emoji">✨</span>
          서버가 정상적으로 실행 중입니다!
          <span class="emoji">✨</span>
        </div>
        
        <div class="api-info">
          <h3>🚀 API 엔드포인트</h3>
          <div class="endpoint">GET /health - 서버 상태 확인</div>
          <div class="endpoint">POST /api/auth/register - 회원가입</div>
          <div class="endpoint">POST /api/auth/login - 로그인</div>
          <div class="endpoint">GET /api/matching/potential - 매칭 가능한 사용자</div>
          <div class="endpoint">POST /api/matching/like/:userId - 좋아요</div>
          <div class="endpoint">GET /api/chat - 채팅 목록</div>
          <div class="endpoint">GET /api/anniversary - 기념일 목록</div>
          <div class="endpoint">GET /api/wishlist - 위시리스트</div>
        </div>
        
        <div class="footer">
          <p>💖 Made with Love</p>
          <p>환경: ${process.env.NODE_ENV || 'development'}</p>
          <p>Socket.IO: ${!isVercel ? '활성화' : '비활성화 (Vercel 환경)'}</p>
        </div>
      </div>
    </body>
    </html>
  `);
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

