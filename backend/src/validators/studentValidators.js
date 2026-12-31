import { body, param } from 'express-validator';

const dateCheck = (field) => body(field)
  .isISO8601({ strict: true }).withMessage(`${field} must be a valid date in YYYY-MM-DD format.`)
  .toDate();

export const studentIdParam = [
  param('id').isInt({ min: 1 }).withMessage('Student record ID must be a positive integer.')
];

export const studentRules = [
  body('first_name').trim().notEmpty().withMessage('First name is required.').isLength({ max: 80 }),
  body('last_name').trim().notEmpty().withMessage('Last name is required.').isLength({ max: 80 }),
  body('student_id').trim().notEmpty().withMessage('Student ID is required.').isLength({ max: 40 }),
  body('email').trim().isEmail().withMessage('Enter a valid email address.').normalizeEmail(),
  dateCheck('date_of_birth'),
  body('contact_number').trim().notEmpty().withMessage('Contact number is required.')
    .matches(/^[+0-9() .-]{7,25}$/).withMessage('Enter a valid contact number.'),
  dateCheck('enrollment_date'),
  body('status').optional().isIn(['Active', 'Inactive', 'Graduated'])
    .withMessage('Status must be Active, Inactive or Graduated.')
];
