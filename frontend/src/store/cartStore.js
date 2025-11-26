import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
    items: JSON.parse(localStorage.getItem('cart')) || [],

    addItem: (listing) => {
        const items = [...get().items, listing];
        localStorage.setItem('cart', JSON.stringify(items));
        set({ items });
    },

    removeItem: (listingId) => {
        const items = get().items.filter(item => item.id !== listingId);
        localStorage.setItem('cart', JSON.stringify(items));
        set({ items });
    },

    clearCart: () => {
        localStorage.removeItem('cart');
        set({ items: [] });
    },

    getTotalAmount: () => {
        return get().items.reduce((total, item) => total + parseFloat(item.price), 0);
    },

    getItemCount: () => {
        return get().items.length;
    }
}));
