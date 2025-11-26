import { Book, Category, Author, Review, ReadingProgress } from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Get all books
// @route   GET /api/books
// @access  Public
export const getAllBooks = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 20,
            category,
            language,
            search,
            sortBy = 'createdAt',
            order = 'DESC'
        } = req.query;

        const offset = (page - 1) * limit;
        const where = {};

        if (category) {
            where.categoryId = category;
        }

        if (language) {
            where.language = language;
        }

        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { description: { [Op.like]: `%${search}%` } }
            ];
        }

        const { count, rows } = await Book.findAndCountAll({
            where,
            include: [
                { model: Category, as: 'category' },
                { model: Author, as: 'authors' }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [[sortBy, order]]
        });

        res.json({
            books: rows,
            totalBooks: count,
            totalPages: Math.ceil(count / limit),
            currentPage: parseInt(page)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
export const getBookById = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id, {
            include: [
                { model: Category, as: 'category' },
                { model: Author, as: 'authors' },
                {
                    model: Review,
                    as: 'reviews',
                    include: [{ model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'avatar'] }]
                }
            ]
        });

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get featured books
// @route   GET /api/books/featured
// @access  Public
export const getFeaturedBooks = async (req, res) => {
    try {
        const books = await Book.findAll({
            include: [
                { model: Category, as: 'category' },
                { model: Author, as: 'authors' }
            ],
            order: [['rating', 'DESC'], ['downloadCount', 'DESC']],
            limit: 10
        });

        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update reading progress
// @route   POST /api/books/:id/progress
// @access  Private
export const updateReadingProgress = async (req, res) => {
    try {
        const { currentPage, percentage } = req.body;
        const bookId = req.params.id;
        const userId = req.user.id;

        const [progress, created] = await ReadingProgress.findOrCreate({
            where: { userId, bookId },
            defaults: {
                currentPage,
                percentage,
                lastAccessed: new Date(),
                isCompleted: percentage >= 100
            }
        });

        if (!created) {
            progress.currentPage = currentPage;
            progress.percentage = percentage;
            progress.lastAccessed = new Date();
            progress.isCompleted = percentage >= 100;
            await progress.save();
        }

        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get reading progress for a book
// @route   GET /api/books/:id/progress
// @access  Private
export const getReadingProgress = async (req, res) => {
    try {
        const progress = await ReadingProgress.findOne({
            where: {
                userId: req.user.id,
                bookId: req.params.id
            }
        });

        if (!progress) {
            return res.json({ currentPage: 0, percentage: 0 });
        }

        res.json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Add book review
// @route   POST /api/books/:id/reviews
// @access  Private
export const addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const book = await Book.findByPk(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        // Check if user already reviewed this book
        const existingReview = await Review.findOne({
            where: {
                userId: req.user.id,
                bookId: req.params.id
            }
        });

        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this book' });
        }

        const review = await Review.create({
            userId: req.user.id,
            bookId: req.params.id,
            rating,
            comment
        });

        // Update book rating
        const reviews = await Review.findAll({ where: { bookId: req.params.id } });
        const avgRating = reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length;
        book.rating = avgRating.toFixed(2);
        await book.save();

        res.status(201).json(review);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get all categories
// @route   GET /api/books/categories
// @access  Public
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll({
            include: [{
                model: Book,
                as: 'books',
                attributes: ['id']
            }]
        });

        res.json(categories);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
