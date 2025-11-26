import express from 'express';
import { getReadingHistory, getCompletedBooks } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/reading-progress', protect, getReadingHistory);
router.get('/completed-books', protect, getCompletedBooks);

export default router;
