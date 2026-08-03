const router     = require('express').Router();
const cloudinary = require('cloudinary').v2;
const Event      = require('../models/Event');
const RSVP       = require('../models/RSVP');
const { protect, requireRole } = require('../middleware/auth');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (file) => {
  const result = await cloudinary.uploader.upload(file.tempFilePath, {
    folder: 'eventhub',
    transformation: [{ width: 900, height: 500, crop: 'fill', quality: 'auto' }]
  });
  return { url: result.secure_url, publicId: result.public_id };
};

const deleteImage = async (publicId) => {
  if (publicId) await cloudinary.uploader.destroy(publicId);
};

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const events = await Event.find(filter)
      .populate('organizer', 'name email')
      .sort({ date: 1 });
    res.json(events);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/my', protect, requireRole('organizer', 'admin'), async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id }).sort({ date: -1 });
    res.json(events);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', protect, requireRole('organizer', 'admin'), async (req, res) => {
  try {
    let image = '', imagePublicId = '';
    if (req.files?.image) {
      const uploaded = await uploadImage(req.files.image);
      image = uploaded.url;
      imagePublicId = uploaded.publicId;
    }
    const event = await Event.create({
      ...req.body,
      availableSeats: req.body.totalSeats,
      organizer: req.user._id,
      image,
      imagePublicId,
    });
    res.status(201).json(event);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.put('/:id', protect, requireRole('organizer', 'admin'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (req.user.role !== 'admin' && event.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your event' });
    let image = event.image;
    let imagePublicId = event.imagePublicId;
    if (req.files?.image) {
      await deleteImage(event.imagePublicId);
      const uploaded = await uploadImage(req.files.image);
      image = uploaded.url;
      imagePublicId = uploaded.publicId;
    }
    const updated = await Event.findByIdAndUpdate(
      req.params.id,
      { ...req.body, image, imagePublicId },
      { new: true }
    );
    res.json(updated);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', protect, requireRole('organizer', 'admin'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (req.user.role !== 'admin' && event.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your event' });
    await deleteImage(event.imagePublicId);
    await Event.findByIdAndDelete(req.params.id);
    await RSVP.deleteMany({ event: req.params.id });
    res.json({ message: 'Event deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id/attendees', protect, requireRole('organizer', 'admin'), async (req, res) => {
  try {
    const rsvps = await RSVP.find({ event: req.params.id }).populate('user', 'name email');
    res.json(rsvps);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;