import express from 'express';
import { bookDemo } from '../controllers/demoController.js';
import { demoValidationRules } from '../middleware/validation.js';

const router = express.Router();

router.post('/book', demoValidationRules, bookDemo);

export default router;