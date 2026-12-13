import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { validate } from '../middleware/validate.middleware';
import { loginZSchema, registerZSchema } from '../models/users';
import { authenticateJWT } from '../middleware/auth.middleware';

const router = Router();
const authController = new AuthController();

router.post('/register', validate(registerZSchema), authController.register);
router.post('/login', validate(loginZSchema), authController.login);
router.get('/me', authenticateJWT, authController.me);
// no authenticateJWT: the access token may have expired, the refresh cookie proves who you are
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

export default router;