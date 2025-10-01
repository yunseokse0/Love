const jwt = require('jsonwebtoken');
const { User, Message } = require('../models');

module.exports = (io) => {
  // Authentication middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findByPk(decoded.userId);

      if (!user) {
        return next(new Error('User not found'));
      }

      socket.userId = user.id;
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', async (socket) => {
    console.log(`✅ User connected: ${socket.user.name} (${socket.userId})`);

    // Update user online status
    await User.update({ online: true }, { where: { id: socket.userId } });
    
    // Broadcast user online status
    io.emit('user_online', { userId: socket.userId });

    // Join chat room
    socket.on('join_chat', (chatId) => {
      socket.join(`chat_${chatId}`);
      console.log(`User ${socket.userId} joined chat ${chatId}`);
    });

    // Leave chat room
    socket.on('leave_chat', (chatId) => {
      socket.leave(`chat_${chatId}`);
      console.log(`User ${socket.userId} left chat ${chatId}`);
    });

    // Send message
    socket.on('send_message', async (data) => {
      try {
        const { chatId, message } = data;

        // Save message to database
        const newMessage = await Message.create({
          chatId,
          senderId: socket.userId,
          text: message.text,
          type: message.type || 'text',
        });

        const messageWithSender = await Message.findByPk(newMessage.id, {
          include: [
            { association: 'sender', attributes: ['id', 'name', 'profilePhoto'] },
          ],
        });

        // Broadcast message to chat room
        io.to(`chat_${chatId}`).emit('new_message', messageWithSender);
      } catch (error) {
        console.error('Send message error:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicators
    socket.on('typing_start', (chatId) => {
      socket.to(`chat_${chatId}`).emit('user_typing', {
        userId: socket.userId,
        isTyping: true,
      });
    });

    socket.on('typing_stop', (chatId) => {
      socket.to(`chat_${chatId}`).emit('user_typing', {
        userId: socket.userId,
        isTyping: false,
      });
    });

    // Disconnect
    socket.on('disconnect', async () => {
      console.log(`❌ User disconnected: ${socket.user.name} (${socket.userId})`);
      
      // Update user offline status
      await User.update(
        { online: false, lastSeen: new Date() },
        { where: { id: socket.userId } }
      );

      // Broadcast user offline status
      io.emit('user_offline', { userId: socket.userId });
    });
  });
};

