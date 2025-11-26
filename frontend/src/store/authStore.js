import { create } from 'zustand';
import { authService } from '../services/authService';

export const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,

    login: async (credentials) => {
        set({ loading: true, error: null });
        try {
            const data = await authService.login(credentials);
            set({ user: data, token: data.token, loading: false });
            return data;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Login failed', loading: false });
            throw error;
        }
    },

    register: async (userData) => {
        set({ loading: true, error: null });
        try {
            const data = await authService.register(userData);
            set({ user: data, token: data.token, loading: false });
            return data;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Registration failed', loading: false });
            throw error;
        }
    },

    logout: () => {
        authService.logout();
        set({ user: null, token: null });
    },

    updateProfile: async (userData) => {
        set({ loading: true, error: null });
        try {
            const data = await authService.updateProfile(userData);
            set({ user: data, loading: false });
            return data;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Update failed', loading: false });
            throw error;
        }
    },

    clearError: () => set({ error: null })
}));
