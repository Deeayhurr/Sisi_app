import api from './api';

export const marketplaceService = {
    getAllListings: async (params = {}) => {
        const response = await api.get('/marketplace/listings', { params });
        return response.data;
    },

    getListingById: async (id) => {
        const response = await api.get(`/marketplace/listings/${id}`);
        return response.data;
    },

    createListing: async (listingData) => {
        const response = await api.post('/marketplace/listings', listingData);
        return response.data;
    },

    updateListing: async (id, listingData) => {
        const response = await api.put(`/marketplace/listings/${id}`, listingData);
        return response.data;
    },

    deleteListing: async (id) => {
        const response = await api.delete(`/marketplace/listings/${id}`);
        return response.data;
    },

    getUserListings: async () => {
        const response = await api.get('/marketplace/my-listings');
        return response.data;
    },

    createOrder: async (orderData) => {
        const response = await api.post('/marketplace/orders', orderData);
        return response.data;
    },

    getUserOrders: async () => {
        const response = await api.get('/marketplace/orders');
        return response.data;
    }
};
