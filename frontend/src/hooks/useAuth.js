import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
    const { user, token, loading, error, login, register, logout, updateProfile, clearError } = useAuthStore();

    const isAuthenticated = !!token && !!user;
    const isAdmin = user?.role === 'admin';

    return {
        user,
        token,
        loading,
        error,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        clearError
    };
};
