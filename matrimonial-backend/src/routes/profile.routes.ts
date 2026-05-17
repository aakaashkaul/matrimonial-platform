import { Router } from 'express';
import { getMyProfile, updateProfile, searchProfiles, mockPaymentWebhook } from '../controllers/profile.controller';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.get('/me', authMiddleware, getMyProfile);
router.put('/me', authMiddleware, updateProfile);
router.get('/search', authMiddleware, searchProfiles);
router.post('/webhooks/payment', mockPaymentWebhook);

export default router;
