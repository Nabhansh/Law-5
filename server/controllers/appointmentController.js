const db = require('../db/database');
const { v4: uuidv4 } = require('uuid');

// POST /api/appointments — book a new consultation
const createAppointment = async (req, res) => {
  try {
    const {
      name, phone, email, caseType,
      preferredDate, preferredTime, message
    } = req.body;

    const appointment = {
      id: uuidv4(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      caseType,
      preferredDate,
      preferredTime,
      message: message ? message.trim() : '',
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    db.appointments.insert(appointment, (err, newDoc) => {
      if (err) {
        console.error('DB insert error:', err);
        return res.status(500).json({ success: false, message: 'Failed to save appointment.' });
      }
      res.status(201).json({
        success: true,
        message: 'Appointment request received. We will confirm within 24 hours.',
        id: newDoc.id
      });
    });
  } catch (err) {
    console.error('Create appointment error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// GET /api/appointments — admin: list all
const getAppointments = (req, res) => {
  db.appointments
    .find({})
    .sort({ createdAt: -1 })
    .exec((err, docs) => {
      if (err) return res.status(500).json({ success: false, message: 'DB error.' });
      res.json({ success: true, appointments: docs, total: docs.length });
    });
};

// PATCH /api/appointments/:id — update status
const updateAppointmentStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status.' });
  }
  db.appointments.update(
    { id },
    { $set: { status, updatedAt: new Date() } },
    {},
    (err, numReplaced) => {
      if (err || !numReplaced)
        return res.status(404).json({ success: false, message: 'Appointment not found.' });
      res.json({ success: true, message: 'Status updated.' });
    }
  );
};

// DELETE /api/appointments/:id
const deleteAppointment = (req, res) => {
  const { id } = req.params;
  db.appointments.remove({ id }, {}, (err, numRemoved) => {
    if (err || !numRemoved)
      return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, message: 'Appointment deleted.' });
  });
};

module.exports = { createAppointment, getAppointments, updateAppointmentStatus, deleteAppointment };
