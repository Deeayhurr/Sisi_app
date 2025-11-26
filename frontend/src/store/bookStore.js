import { create } from 'zustand';
import { bookService } from '../services/bookService';

export const useBookStore = create((set, get) => ({
    books: [],
    featuredBooks: [],
    currentBook: null,
    categories: [],
    loading: false,
    error: null,
    pagination: {
        currentPage: 1,
        totalPages: 1,
        totalBooks: 0
    },
    filters: {
        search: '',
        category: '',
        language: '',
        sortBy: 'createdAt',
        order: 'DESC'
    },

    fetchBooks: async (params) => {
        set({ loading: true, error: null });
        try {
            const data = await bookService.getAllBooks({ ...get().filters, ...params });
            set({
                books: data.books,
                pagination: {
                    currentPage: data.currentPage,
                    totalPages: data.totalPages,
                    totalBooks: data.totalBooks
                },
                loading: false
            });
        } catch (error) {
            set({ error: error.response?.data?.message || 'Failed to fetch books', loading: false });
        }
    },

    fetchFeaturedBooks: async () => {
        try {
            const data = await bookService.getFeaturedBooks();
            set({ featuredBooks: data });
        } catch (error) {
            console.error('Failed to fetch featured books:', error);
        }
    },

    fetchBookById: async (id) => {
        set({ loading: true, error: null });
        try {
            const data = await bookService.getBookById(id);
            set({ currentBook: data, loading: false });
            return data;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Failed to fetch book', loading: false });
            throw error;
        }
    },

    fetchCategories: async () => {
        try {
            const data = await bookService.getCategories();
            set({ categories: data });
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    },

    setFilters: (filters) => {
        set({ filters: { ...get().filters, ...filters } });
    },

    clearCurrentBook: () => set({ currentBook: null })
}));
