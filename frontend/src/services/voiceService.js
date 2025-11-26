import api from './api';

export const voiceService = {
    processCommand: async (command, context = {}) => {
        const response = await api.post('/voice/command', { command, context });
        return response.data;
    }
};
