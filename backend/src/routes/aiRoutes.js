import express from 'express';
import axios from 'axios';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL;

router.post('/chat', async (req, res) => {
  if (!AI_SERVICE_URL) {
    return res.status(500).json({ msg: 'AI service is not configured' });
  }

  console.log('=== AI PROXY REQUEST ===');
  console.log('Body keys:', Object.keys(req.body));
  console.log('Message:', req.body.message);
  console.log('History length:', req.body.history?.length);
  console.log('ResumeData present:', !!req.body.resumeData);
  console.log('========================');

  try {
    const response = await axios.post(
      `${AI_SERVICE_URL}/chat`,
      req.body,
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 60000
      }
    );

    console.log('AI service responded successfully');
    res.json(response.data);

  } catch (error) {
    console.error('=== AI PROXY ERROR ===');
    console.error('Error type:', error.name);
    console.error('Error message:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Response data:', error.response.data);
      res.status(error.response.status).json(error.response.data);
    } else if (error.code === 'ECONNREFUSED') {
       res.status(500).json({ msg: 'AI service is not running. Failed to connect.' });
    } else if (error.code === 'ECONNABORTED') {
       res.status(504).json({ msg: 'AI service timed out.' });
    } else {
      res.status(500).json({ msg: 'AI service proxy failed', error: error.message });
    }
    console.error('======================');
  }
});

export default router;