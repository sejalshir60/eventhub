const router = require('express').Router();
const RSVP   = require('../models/RSVP');
const Event  = require('../models/Event');
const { protect } = require('../middleware/auth');

// POST /api/rsvps/:eventId
router.post('/:eventId', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.availableSeats <= 0) return res.status(400).json({ message: 'No seats available' });
    if (await RSVP.findOne({ event: req.params.eventId, user: req.user._id }))
      return res.status(400).json({ message: 'Already RSVPed' });

    await RSVP.create({ event: req.params.eventId, user: req.user._id });
    await Event.findByIdAndUpdate(req.params.eventId, { $inc: { availableSeats: -1 } });
    res.status(201).json({ message: 'RSVP successful' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/rsvps/:eventId
router.delete('/:eventId', protect, async (req, res) => {
  try {
    const rsvp = await RSVP.findOneAndDelete({ event: req.params.eventId, user: req.user._id });
    if (!rsvp) return res.status(404).json({ message: 'RSVP not found' });
    await Event.findByIdAndUpdate(req.params.eventId, { $inc: { availableSeats: 1 } });
    res.json({ message: 'RSVP cancelled' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET /api/rsvps/my
router.get('/my/list', protect, async (req, res) => {
  try {
    const rsvps = await RSVP.find({ user: req.user._id }).populate('event').sort({ createdAt: -1 });
    res.json(rsvps);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
