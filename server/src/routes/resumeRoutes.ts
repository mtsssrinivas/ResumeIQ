import { Router } from 'express';
import {
  analyzeResume,
  getAnalysisHistory,
  getAnalysisById,
  deleteAnalysis,
} from '../controllers/resumeController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { uploadResume } from '../middleware/uploadMiddleware.js';

const router = Router();

// Protected routes
router.post('/analyze', authenticate, uploadResume.single('resume'), analyzeResume);
router.get('/history', authenticate, getAnalysisHistory);
router.get('/:id', authenticate, getAnalysisById);
router.delete('/:id', authenticate, deleteAnalysis);

export default router;
