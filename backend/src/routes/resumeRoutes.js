import express from 'express';
import {
  getResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume,
} from '../controllers/resumeController.js'; // Note: .js extension is often needed in ES Modules
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
// All routes are protected by the authMiddleware
router.use(protect);

// @route   GET /api/resumes
// @desc    Get all resumes for the logged-in user
router.get('/', getResumes);

// @route   GET /api/resumes/:id
// @desc    Get a single resume by ID
router.get('/:id', getResumeById);

// @route   POST /api/resumes
// @desc    Create a new resume
router.post('/', createResume);

// @route   PUT /api/resumes/:id
// @desc    Update a resume
router.put('/:id', updateResume);

// @route   DELETE /api/resumes/:id
// @desc    Delete a resume
router.delete('/:id', deleteResume);

export default router;