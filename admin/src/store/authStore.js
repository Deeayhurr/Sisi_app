import { create } from 'zustand';
import api from '../services/api';

export const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('admin_user')) || null,
    token: localStorage.getItem('admin_token') || null,
    loading: false,
    error: null,

    login: async (credentials) => {
        set({ loading: true, error: null });
        try {
            const response = await api.post('/auth/login', credentials);
            const { data } = response;

            if (data.role !== 'admin') {
                throw new Error('Access denied. Admin privileges required.');
            }

            localStorage.setItem('admin_token', data.token);
            localStorage.setItem('admin_user', JSON.stringify(data));
            set({ user: data, token: data.token, loading: false });
            return data;
        } catch (error) {
            const message = error.response?.data?.message || error.message || 'Login failed';
            set({ error: message, loading: false });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        set({ user: null, token: null });
    }
}));
