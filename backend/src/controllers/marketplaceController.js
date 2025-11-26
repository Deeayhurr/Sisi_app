import { MarketplaceListing, Book, User, Order, Category, Author } from '../models/index.js';
import { Op } from 'sequelize';

// @desc    Get all marketplace listings
// @route   GET /api/marketplace/listings
// @access  Public
export const getAllListings = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 20,
            listingType,
            condition,
            minPrice,
            maxPrice,
            search
        } = req.query;

        const offset = (page - 1) * limit;
        const where = { status: 'active' };

        if (listingType) {
            where.listingType = listingType;
        }

        if (condition) {
            where.condition = condition;
        }

        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice) where.price[Op.gte] = minPrice;
            if (maxPrice) where.price[Op.lte] = maxPrice;
        }

        const { count, rows } = await MarketplaceListing.findAndCountAll({
            where,
            include: [
                {
                    model: Book,
                    as: 'book',
                    include: [
                        { model: Category, as: 'category' },
                        { model: Author, as: 'authors' }
                    ],
                    where: search ? {
                        title: { [Op.like]: `%${search}%` }
                    } : undefined
                },
                { model: User, as: 'seller', attributes: ['id', 'firstName', 'lastName', 'avatar'] }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        res.json({
            listings: rows,
            totalListings: count,
            totalPages: Math.ceil(count / limit),
            currentPage: parseInt(page)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single listing
// @route   GET /api/marketplace/listings/:id
// @access  Public
export const getListingById = async (req, res) => {
    try {
        const listing = await MarketplaceListing.findByPk(req.params.id, {
            include: [
                {
                    model: Book,
                    as: 'book',
                    include: [
                        { model: Category, as: 'category' },
                        { model: Author, as: 'authors' }
                    ]
                },
                { model: User, as: 'seller', attributes: ['id', 'firstName', 'lastName', 'avatar', 'email'] }
            ]
        });

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        res.json(listing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create new listing
// @route   POST /api/marketplace/listings
// @access  Private
export const createListing = async (req, res) => {
    try {
        const { bookId, price, condition, listingType, description, images, exchangePreferences } = req.body;

        const book = await Book.findByPk(bookId);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const listing = await MarketplaceListing.create({
            bookId,
            sellerId: req.user.id,
            price,
            condition,
            listingType,
            description,
            images,
            exchangePreferences
        });

        const createdListing = await MarketplaceListing.findByPk(listing.id, {
            include: [
                { model: Book, as: 'book' },
                { model: User, as: 'seller', attributes: ['id', 'firstName', 'lastName'] }
            ]
        });

        res.status(201).json(createdListing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update listing
// @route   PUT /api/marketplace/listings/:id
// @access  Private
export const updateListing = async (req, res) => {
    try {
        const listing = await MarketplaceListing.findByPk(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Check if user owns the listing
        if (listing.sellerId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this listing' });
        }

        const { price, condition, status, description, images, exchangePreferences } = req.body;

        listing.price = price !== undefined ? price : listing.price;
        listing.condition = condition || listing.condition;
        listing.status = status || listing.status;
        listing.description = description !== undefined ? description : listing.description;
        listing.images = images || listing.images;
        listing.exchangePreferences = exchangePreferences !== undefined ? exchangePreferences : listing.exchangePreferences;

        await listing.save();

        res.json(listing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete listing
// @route   DELETE /api/marketplace/listings/:id
// @access  Private
export const deleteListing = async (req, res) => {
    try {
        const listing = await MarketplaceListing.findByPk(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Check if user owns the listing or is admin
        if (listing.sellerId !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this listing' });
        }

        await listing.destroy();

        res.json({ message: 'Listing removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create order (purchase)
// @route   POST /api/marketplace/orders
// @access  Private
export const createOrder = async (req, res) => {
    try {
        const { listingId, shippingInfo, paymentMethod } = req.body;

        const listing = await MarketplaceListing.findByPk(listingId);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        if (listing.status !== 'active') {
            return res.status(400).json({ message: 'Listing is not available' });
        }

        if (listing.sellerId === req.user.id) {
            return res.status(400).json({ message: 'Cannot purchase your own listing' });
        }

        const order = await Order.create({
            listingId,
            buyerId: req.user.id,
            totalAmount: listing.price,
            status: 'paid', // Mock payment for demo
            paymentInfo: {
                method: paymentMethod || 'mock',
                transactionId: `MOCK-${Date.now()}`,
                paidAt: new Date()
            },
            shippingInfo
        });

        // Update listing status
        listing.status = 'sold';
        await listing.save();

        const createdOrder = await Order.findByPk(order.id, {
            include: [
                {
                    model: MarketplaceListing,
                    as: 'listing',
                    include: [{ model: Book, as: 'book' }]
                },
                { model: User, as: 'buyer', attributes: ['id', 'firstName', 'lastName', 'email'] }
            ]
        });

        res.status(201).json(createdOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's orders
// @route   GET /api/marketplace/orders
// @access  Private
export const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { buyerId: req.user.id },
            include: [
                {
                    model: MarketplaceListing,
                    as: 'listing',
                    include: [
                        { model: Book, as: 'book' },
                        { model: User, as: 'seller', attributes: ['id', 'firstName', 'lastName'] }
                    ]
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's listings
// @route   GET /api/marketplace/my-listings
// @access  Private
export const getUserListings = async (req, res) => {
    try {
        const listings = await MarketplaceListing.findAll({
            where: { sellerId: req.user.id },
            include: [{ model: Book, as: 'book' }],
            order: [['createdAt', 'DESC']]
        });

        res.json(listings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
