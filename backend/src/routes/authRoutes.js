import express from 'express';
import { signup, login, refreshAccessToken, logout } from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/refresh', refreshAccessToken); // New route
router.post('/logout', logout);             // New route

export default router;