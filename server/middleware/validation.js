const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

const validateAppointment = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 100 }),
  body('phone').trim().notEmpty().withMessage('Phone number is required.')
    .matches(/^[+\d\s\-()]{7,20}$/).withMessage('Invalid phone number.'),
  body('email').trim().isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('caseType').trim().notEmpty().withMessage('Case type is required.'),
  body('preferredDate').notEmpty().withMessage('Preferred date is required.'),
  body('preferredTime').notEmpty().withMessage('Preferred time is required.'),
  body('message').optional().trim().isLength({ max: 2000 }),
  handleValidation
];

const validateTestimonial = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 100 }),
  body('practiceArea').trim().notEmpty().withMessage('Practice area is required.'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1–5.'),
  body('review').trim().notEmpty().withMessage('Review is required.').isLength({ min: 20, max: 1000 }),
  handleValidation
];

const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('email').trim().isEmail().withMessage('Valid email is required.').normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Message is required.').isLength({ min: 10, max: 2000 }),
  handleValidation
];

module.exports = { validateAppointment, validateTestimonial, validateContact };
