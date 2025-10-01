const express = require('express');
const auth = require('../middleware/auth');
const { Anniversary } = require('../models');

const router = express.Router();

// Get all anniversaries
router.get('/', auth, async (req, res) => {
  try {
    const anniversaries = await Anniversary.findAll({
      where: { userId: req.userId },
      order: [['date', 'ASC']],
    });

    res.json(anniversaries);
  } catch (error) {
    console.error('Get anniversaries error:', error);
    res.status(500).json({ error: 'Failed to get anniversaries' });
  }
});

// Create anniversary
router.post('/', auth, async (req, res) => {
  try {
    const { date, description, photos = [] } = req.body;

    const anniversary = await Anniversary.create({
      userId: req.userId,
      date,
      description,
      photos,
    });

    res.status(201).json(anniversary);
  } catch (error) {
    console.error('Create anniversary error:', error);
    res.status(500).json({ error: 'Failed to create anniversary' });
  }
});

// Update anniversary
router.put('/:id', auth, async (req, res) => {
  try {
    const { date, description, photos } = req.body;

    const anniversary = await Anniversary.findOne({
      where: {
        id: req.params.id,
        userId: req.userId,
      },
    });

    if (!anniversary) {
      return res.status(404).json({ error: 'Anniversary not found' });
    }

    await anniversary.update({
      date: date || anniversary.date,
      description: description || anniversary.description,
      photos: photos !== undefined ? photos : anniversary.photos,
    });

    res.json(anniversary);
  } catch (error) {
    console.error('Update anniversary error:', error);
    res.status(500).json({ error: 'Failed to update anniversary' });
  }
});

// Delete anniversary
router.delete('/:id', auth, async (req, res) => {
  try {
    const anniversary = await Anniversary.findOne({
      where: {
        id: req.params.id,
        userId: req.userId,
      },
    });

    if (!anniversary) {
      return res.status(404).json({ error: 'Anniversary not found' });
    }

    await anniversary.destroy();

    res.json({ message: 'Anniversary deleted' });
  } catch (error) {
    console.error('Delete anniversary error:', error);
    res.status(500).json({ error: 'Failed to delete anniversary' });
  }
});

module.exports = router;

