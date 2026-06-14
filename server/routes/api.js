const router = require('express').Router();
const appointmentCtrl = require('../controllers/appointmentController');
const testimonialCtrl = require('../controllers/testimonialController');
const blogCtrl = require('../controllers/blogController');
const generalCtrl = require('../controllers/generalController');
const { validateAppointment, validateTestimonial, validateContact } = require('../middleware/validation');

// ── Public routes ─────────────────────────────────────────────
router.get('/stats', generalCtrl.getStats);

// Appointments
router.post('/appointments', validateAppointment, appointmentCtrl.createAppointment);

// Testimonials
router.get('/testimonials', testimonialCtrl.getTestimonials);
router.post('/testimonials', validateTestimonial, testimonialCtrl.createTestimonial);

// Blog
router.get('/blog', blogCtrl.getBlogPosts);
router.get('/blog/:slug', blogCtrl.getBlogPost);

// Case studies
router.get('/cases', generalCtrl.getCaseStudies);

// Contact
router.post('/contact', validateContact, generalCtrl.createContact);

// ── Admin routes (prefixed /admin — add auth in production) ───
router.get('/admin/appointments', appointmentCtrl.getAppointments);
router.patch('/admin/appointments/:id/status', appointmentCtrl.updateAppointmentStatus);
router.delete('/admin/appointments/:id', appointmentCtrl.deleteAppointment);

router.get('/admin/testimonials', testimonialCtrl.getAllTestimonials);
router.patch('/admin/testimonials/:id/approve', testimonialCtrl.approveTestimonial);
router.delete('/admin/testimonials/:id', testimonialCtrl.deleteTestimonial);

router.get('/admin/contacts', generalCtrl.getContacts);

module.exports = router;
