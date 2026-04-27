const router = require('express').Router();
const User   = require('../models/User');
const { protect, requireRole } = require('../middleware/auth');

// GET /api/users/profile
router.get('/profile', protect, (req, res) => res.json(req.user));

// PUT /api/users/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id, { name: req.body.name }, { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// PUT /api/users/:id/role  (admin only)
router.put('/:id/role', protect, requireRole('admin'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id, { role: req.body.role }, { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;
