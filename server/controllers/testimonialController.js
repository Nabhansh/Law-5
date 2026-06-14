const db = require('../db/database');
const { v4: uuidv4 } = require('uuid');

// GET /api/testimonials — approved only (public)
const getTestimonials = (req, res) => {
  db.testimonials.find({ approved: true }).sort({ createdAt: -1 }).exec((err, docs) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    res.json({ success: true, testimonials: docs });
  });
};

// GET /api/testimonials/all — admin: all incl. pending
const getAllTestimonials = (req, res) => {
  db.testimonials.find({}).sort({ createdAt: -1 }).exec((err, docs) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    res.json({ success: true, testimonials: docs });
  });
};

// POST /api/testimonials — submit a review
const createTestimonial = (req, res) => {
  const { name, location, practiceArea, rating, review } = req.body;
  const doc = {
    id: uuidv4(),
    name: name.trim(),
    location: location ? location.trim() : '',
    practiceArea,
    rating: parseInt(rating) || 5,
    review: review.trim(),
    approved: false,
    createdAt: new Date()
  };
  db.testimonials.insert(doc, (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to save.' });
    res.status(201).json({ success: true, message: 'Thank you! Your review has been submitted for approval.' });
  });
};

// PATCH /api/testimonials/:id/approve — admin
const approveTestimonial = (req, res) => {
  const { id } = req.params;
  db.testimonials.update({ id }, { $set: { approved: true } }, {}, (err, n) => {
    if (err || !n) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, message: 'Testimonial approved.' });
  });
};

// DELETE /api/testimonials/:id — admin
const deleteTestimonial = (req, res) => {
  const { id } = req.params;
  db.testimonials.remove({ id }, {}, (err, n) => {
    if (err || !n) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, message: 'Deleted.' });
  });
};

module.exports = { getTestimonials, getAllTestimonials, createTestimonial, approveTestimonial, deleteTestimonial };
