import { create } from 'zustand';

export const useVoiceStore = create((set) => ({
    isListening: false,
    lastCommand: '',
    commandHistory: [],
    error: null,

    setListening: (listening) => set({ isListening: listening }),

    addCommand: (command) => set((state) => ({
        lastCommand: command,
        commandHistory: [command, ...state.commandHistory].slice(0, 10) // Keep last 10 commands
    })),

    setError: (error) => set({ error }),

    clearError: () => set({ error: null })
}));
