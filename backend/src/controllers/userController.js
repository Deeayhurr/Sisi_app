import { ReadingProgress, Book, User } from '../models/index.js';

// @desc    Get user's reading progress
// @route   GET /api/user/reading-progress
// @access  Private
export const getReadingHistory = async (req, res) => {
    try {
        const progress = await ReadingProgress.findAll({
            where: { userId: req.user.id },
            include: [{ model: Book, as: 'book' }],
            order: [['lastAccessed', 'DESC']]
        });

        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's completed books
// @route   GET /api/user/completed-books
// @access  Private
export const getCompletedBooks = async (req, res) => {
    try {
        const completed = await ReadingProgress.findAll({
            where: {
                userId: req.user.id,
                isCompleted: true
            },
            include: [{ model: Book, as: 'book' }],
            order: [['updatedAt', 'DESC']]
        });

        res.json(completed);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
