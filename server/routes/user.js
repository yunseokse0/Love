const express = require('express');
const auth = require('../middleware/auth');
const { User } = require('../models');

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: { exclude: ['password'] },
    });

    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, bio, interests, age, language } = req.body;

    const user = await User.findByPk(req.userId);
    await user.update({
      name: name || user.name,
      bio: bio !== undefined ? bio : user.bio,
      interests: interests !== undefined ? interests : user.interests,
      age: age !== undefined ? age : user.age,
      language: language || user.language,
    });

    const userResponse = user.toJSON();
    delete userResponse.password;

    res.json(userResponse);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Upload profile photo
router.post('/photo', auth, async (req, res) => {
  try {
    // This would handle file upload with multer
    // For now, just send success
    res.json({ message: 'Photo upload endpoint' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload photo' });
  }
});

module.exports = router;

