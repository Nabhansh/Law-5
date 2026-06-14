const db = require('../db/database');
const { v4: uuidv4 } = require('uuid');

// GET /api/cases — all case studies
const getCaseStudies = (req, res) => {
  db.caseStudies.find({}).exec((err, docs) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    res.json({ success: true, cases: docs });
  });
};

// POST /api/contact — general contact message
const createContact = (req, res) => {
  const { name, email, phone, message } = req.body;
  const doc = {
    id: uuidv4(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : '',
    message: message.trim(),
    read: false,
    createdAt: new Date()
  };
  db.contacts.insert(doc, (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to send.' });
    res.status(201).json({ success: true, message: 'Message received. We will respond within 24 hours.' });
  });
};

// GET /api/contact — admin: all messages
const getContacts = (req, res) => {
  db.contacts.find({}).sort({ createdAt: -1 }).exec((err, docs) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error.' });
    res.json({ success: true, contacts: docs, total: docs.length });
  });
};

// GET /api/stats — site stats
const getStats = (req, res) => {
  Promise.all([
    new Promise(r => db.appointments.count({}, (e, c) => r(c || 0))),
    new Promise(r => db.testimonials.count({ approved: true }, (e, c) => r(c || 0))),
    new Promise(r => db.contacts.count({}, (e, c) => r(c || 0))),
    new Promise(r => db.appointments.count({ status: 'completed' }, (e, c) => r(c || 0)))
  ]).then(([totalAppointments, approvedReviews, totalContacts, completedCases]) => {
    res.json({
      success: true,
      stats: {
        yearsExperience: 15,
        casesHandled: 500 + totalAppointments,
        satisfiedClients: 300 + completedCases,
        satisfactionRate: 95
      }
    });
  });
};

module.exports = { getCaseStudies, createContact, getContacts, getStats };
