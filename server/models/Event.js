const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title:          { type: String, required: true, trim: true },
  description:    { type: String, required: true },
  date:           { type: Date, required: true },
  time:           { type: String, required: true },
  location:       { type: String, required: true },
  category:       { type: String, enum: ['technical', 'cultural', 'sports', 'academic', 'other'], required: true },
  totalSeats:     { type: Number, required: true, min: 1 },
  availableSeats: { type: Number, required: true },
  image:          { type: String, default: '' },
  imagePublicId:  { type: String, default: '' },
  organizer:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);