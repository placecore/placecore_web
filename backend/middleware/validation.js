import { body } from 'express-validator';

export const demoValidationRules = [
    body('full_name').notEmpty().withMessage('Full name is required').trim().escape(),
    body('college_name').notEmpty().withMessage('College name is required').trim().escape(),
    body('work_email').isEmail().withMessage('Please provide a valid work email').normalizeEmail(),
    body('phone_number').isLength({ min: 10, max: 15 }).withMessage('Please provide a valid phone number'),
    body('role').isIn(['TPO', 'Dean', 'Principal', 'Director', 'Other']).withMessage('Invalid role selected'),

    // REPLACE your current student_strength rule with this:
    body('student_strength')
        .isIn(['<200', '200–500', '500–1000', '1000+'])
        .withMessage('Invalid student strength selected')
];