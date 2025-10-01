const express = require('express');
const auth = require('../middleware/auth');
const { Wishlist } = require('../models');

const router = express.Router();

// Get all wishes
router.get('/', auth, async (req, res) => {
  try {
    const wishes = await Wishlist.findAll({
      where: { userId: req.userId },
      order: [['createdAt', 'DESC']],
    });

    // Transform wishes to include bothLiked flag
    const transformedWishes = wishes.map(wish => {
      const wishData = wish.toJSON();
      return {
        ...wishData,
        bothLiked: wish.liked && wish.likedBy,
      };
    });

    res.json(transformedWishes);
  } catch (error) {
    console.error('Get wishes error:', error);
    res.status(500).json({ error: 'Failed to get wishes' });
  }
});

// Create wish
router.post('/', auth, async (req, res) => {
  try {
    const { description } = req.body;

    const wish = await Wishlist.create({
      userId: req.userId,
      description,
    });

    res.status(201).json(wish);
  } catch (error) {
    console.error('Create wish error:', error);
    res.status(500).json({ error: 'Failed to create wish' });
  }
});

// Like a wish (partner likes it)
router.post('/:id/like', auth, async (req, res) => {
  try {
    const wish = await Wishlist.findByPk(req.params.id);

    if (!wish) {
      return res.status(404).json({ error: 'Wish not found' });
    }

    // Toggle like
    if (wish.likedBy === req.userId) {
      await wish.update({ liked: false, likedBy: null });
    } else {
      await wish.update({ liked: true, likedBy: req.userId });
    }

    const updatedWish = wish.toJSON();
    res.json({
      ...updatedWish,
      bothLiked: wish.liked && wish.likedBy,
    });
  } catch (error) {
    console.error('Like wish error:', error);
    res.status(500).json({ error: 'Failed to like wish' });
  }
});

// Delete wish
router.delete('/:id', auth, async (req, res) => {
  try {
    const wish = await Wishlist.findOne({
      where: {
        id: req.params.id,
        userId: req.userId,
      },
    });

    if (!wish) {
      return res.status(404).json({ error: 'Wish not found' });
    }

    await wish.destroy();

    res.json({ message: 'Wish deleted' });
  } catch (error) {
    console.error('Delete wish error:', error);
    res.status(500).json({ error: 'Failed to delete wish' });
  }
});

module.exports = router;

