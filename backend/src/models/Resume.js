import mongoose from 'mongoose';

/**
 * This is the new, flexible schema that matches the frontend.
 * We use 'Mixed' to allow any JSON structure for content and settings,
 * which is perfect for your dynamic section-based editor.
 */
const ResumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    default: 'Untitled Resume',
  },
  content: {
    type: mongoose.Schema.Types.Mixed, // Stores the 'sections' array
    required: true,
  },
  settings: {
    type: mongoose.Schema.Types.Mixed, // Stores the 'globalSettings' object
    required: true,
  },
}, { timestamps: true }); // timestamps will add 'createdAt' and 'updatedAt'

const Resume = mongoose.model('Resume', ResumeSchema);
export default Resume;