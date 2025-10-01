const express = require('express');
const { Op } = require('sequelize');
const auth = require('../middleware/auth');
const { User, Match, Chat } = require('../models');

const router = express.Router();

// Get potential matches
router.get('/potential', auth, async (req, res) => {
  try {
    const userId = req.userId;

    // Get users that haven't been matched or passed yet
    const existingMatches = await Match.findAll({
      where: {
        [Op.or]: [
          { userId1: userId },
          { userId2: userId },
        ],
      },
    });

    const excludedUserIds = existingMatches.map(match =>
      match.userId1 === userId ? match.userId2 : match.userId1
    );
    excludedUserIds.push(userId);

    const potentialMatches = await User.findAll({
      where: {
        id: { [Op.notIn]: excludedUserIds },
      },
      attributes: { exclude: ['password'] },
      limit: 20,
    });

    res.json(potentialMatches);
  } catch (error) {
    console.error('Get potential matches error:', error);
    res.status(500).json({ error: 'Failed to get potential matches' });
  }
});

// Like a user
router.post('/like/:userId', auth, async (req, res) => {
  try {
    const currentUserId = req.userId;
    const targetUserId = parseInt(req.params.userId);

    // Check if match already exists
    let match = await Match.findOne({
      where: {
        [Op.or]: [
          { userId1: currentUserId, userId2: targetUserId },
          { userId1: targetUserId, userId2: currentUserId },
        ],
      },
    });

    if (!match) {
      // Create new match
      match = await Match.create({
        userId1: currentUserId,
        userId2: targetUserId,
        user1Liked: true,
        user2Liked: false,
      });
    } else {
      // Update existing match
      if (match.userId1 === currentUserId) {
        await match.update({ user1Liked: true });
      } else {
        await match.update({ user2Liked: true });
      }
    }

    // Check if it's a mutual match
    const isMatched = match.user1Liked && match.user2Liked;
    if (isMatched && !match.matched) {
      await match.update({
        matched: true,
        matchedAt: new Date(),
      });

      // Create chat
      const chat = await Chat.create({ matchId: match.id });

      res.json({
        matched: true,
        match: await match.reload({
          include: [
            { association: 'user1', attributes: { exclude: ['password'] } },
            { association: 'user2', attributes: { exclude: ['password'] } },
          ],
        }),
      });
    } else {
      res.json({ matched: false });
    }
  } catch (error) {
    console.error('Like user error:', error);
    res.status(500).json({ error: 'Failed to like user' });
  }
});

// Pass a user
router.post('/pass/:userId', auth, async (req, res) => {
  try {
    const currentUserId = req.userId;
    const targetUserId = parseInt(req.params.userId);

    // Create a match record with passed status
    await Match.findOrCreate({
      where: {
        [Op.or]: [
          { userId1: currentUserId, userId2: targetUserId },
          { userId1: targetUserId, userId2: currentUserId },
        ],
      },
      defaults: {
        userId1: currentUserId,
        userId2: targetUserId,
        user1Liked: false,
        user2Liked: false,
      },
    });

    res.json({ message: 'User passed' });
  } catch (error) {
    console.error('Pass user error:', error);
    res.status(500).json({ error: 'Failed to pass user' });
  }
});

// Get matches
router.get('/matches', auth, async (req, res) => {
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
        { association: 'user1', attributes: { exclude: ['password'] } },
        { association: 'user2', attributes: { exclude: ['password'] } },
      ],
    });

    res.json(matches);
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ error: 'Failed to get matches' });
  }
});

module.exports = router;

