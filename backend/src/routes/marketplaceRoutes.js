import express from 'express';
import {
    getAllListings,
    getListingById,
    createListing,
    updateListing,
    deleteListing,
    createOrder,
    getUserOrders,
    getUserListings
} from '../controllers/marketplaceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/listings', getAllListings);
router.get('/listings/:id', getListingById);
router.post('/listings', protect, createListing);
router.put('/listings/:id', protect, updateListing);
router.delete('/listings/:id', protect, deleteListing);
router.get('/my-listings', protect, getUserListings);
router.post('/orders', protect, createOrder);
router.get('/orders', protect, getUserOrders);

export default router;
