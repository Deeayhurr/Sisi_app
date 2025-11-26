import api from './api';

export const bookService = {
    getAllBooks: async (params = {}) => {
        const response = await api.get('/books', { params });
        return response.data;
    },

    getBookById: async (id) => {
        const response = await api.get(`/books/${id}`);
        return response.data;
    },

    getFeaturedBooks: async () => {
        const response = await api.get('/books/featured');
        return response.data;
    },

    getCategories: async () => {
        const response = await api.get('/books/categories');
        return response.data;
    },

    updateReadingProgress: async (bookId, progress) => {
        const response = await api.post(`/books/${bookId}/progress`, progress);
        return response.data;
    },

    getReadingProgress: async (bookId) => {
        const response = await api.get(`/books/${bookId}/progress`);
        return response.data;
    },

    addReview: async (bookId, review) => {
        const response = await api.post(`/books/${bookId}/reviews`, review);
        return response.data;
    }
};
