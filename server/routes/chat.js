const express = require('express');
const { Op } = require('sequelize');
const axios = require('axios');
const auth = require('../middleware/auth');
const { Chat, Message, Match, User } = require('../models');

const router = express.Router();

// Get all chats for current user
router.get('/', auth, async (req, res) => {
  try {
    const matches = await Match.findAll({
      where: {
        [Op.or]: [
          { userId1: req.userId },
          { userId2: req.userId },
        ],
        matched: true,
      },
      include: [
        {
          model: Chat,
          include: [
            {
              model: Message,
              limit: 1,
              order: [['createdAt', 'DESC']],
            },
          ],
        },
        { association: 'user1', attributes: { exclude: ['password'] } },
        { association: 'user2', attributes: { exclude: ['password'] } },
      ],
    });

    const chats = matches.map(match => {
      const otherUser = match.userId1 === req.userId ? match.user2 : match.user1;
      return {
        id: match.Chat?.id,
        matchId: match.id,
        otherUser,
        lastMessage: match.Chat?.Messages?.[0] || null,
        unreadCount: 0, // TODO: Implement unread count
      };
    }).filter(chat => chat.id); // Only return chats that exist

    res.json(chats);
  } catch (error) {
    console.error('Get chats error:', error);
    res.status(500).json({ error: 'Failed to get chats' });
  }
});

// Get messages for a chat
router.get('/:chatId/messages', auth, async (req, res) => {
  try {
    const chatId = req.params.chatId;

    const messages = await Message.findAll({
      where: { chatId },
      include: [
        { association: 'sender', attributes: ['id', 'name', 'profilePhoto'] },
      ],
      order: [['createdAt', 'ASC']],
    });

    res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to get messages' });
  }
});

// Send a message
router.post('/:chatId/messages', auth, async (req, res) => {
  try {
    const chatId = req.params.chatId;
    const { text, type = 'text' } = req.body;

    const message = await Message.create({
      chatId,
      senderId: req.userId,
      text,
      type,
    });

    const messageWithSender = await Message.findByPk(message.id, {
      include: [
        { association: 'sender', attributes: ['id', 'name', 'profilePhoto'] },
      ],
    });

    res.json(messageWithSender);
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Translate message
router.post('/translate', auth, async (req, res) => {
  try {
    const { text, targetLang } = req.body;

    // Google Translate API integration
    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
    
    if (!apiKey) {
      return res.json({ translatedText: text }); // Return original if no API key
    }

    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
      {
        q: text,
        target: targetLang,
      }
    );

    const translatedText = response.data.data.translations[0].translatedText;

    res.json({ translatedText });
  } catch (error) {
    console.error('Translation error:', error);
    res.json({ translatedText: text }); // Return original on error
  }
});

module.exports = router;

