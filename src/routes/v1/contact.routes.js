import { Router } from 'express';
import { submitContactMessage } from '../../controllers/contact.controller.js';
import { contactLimiter } from '../../middleware/rateLimiter.js';

const router = Router();

router.post('/', contactLimiter, submitContactMessage);

export default router;
