import express from 'express';
import {
    getAllBooks,
    getBookById,
    getFeaturedBooks,
    updateReadingProgress,
    getReadingProgress,
    addReview,
    getCategories
} from '../controllers/bookController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllBooks);
router.get('/featured', getFeaturedBooks);
router.get('/categories', getCategories);
router.get('/:id', getBookById);
router.post('/:id/progress', protect, updateReadingProgress);
router.get('/:id/progress', protect, getReadingProgress);
router.post('/:id/reviews', protect, addReview);

export default router;
