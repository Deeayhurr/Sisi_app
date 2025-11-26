import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceStore } from '../store/voiceStore';
import { voiceService } from '../services/voiceService';

export const useVoiceCommands = (context = {}) => {
    const navigate = useNavigate();
    const { isListening, setListening, addCommand, setError, clearError } = useVoiceStore();

    const handleVoiceCommand = useCallback(async (transcript) => {
        try {
            clearError();
            addCommand(transcript);

            // Process command through backend
            const response = await voiceService.processCommand(transcript, context);

            // Execute action based on response
            switch (response.action) {
                case 'navigate':
                    navigate(response.data.route);
                    break;
                case 'search':
                    if (context.onSearch) {
                        context.onSearch(response.data.query);
                    }
                    break;
                case 'next-page':
                    if (context.onNextPage) {
                        context.onNextPage();
                    }
                    break;
                case 'previous-page':
                    if (context.onPreviousPage) {
                        context.onPreviousPage();
                    }
                    break;
                case ' play-audio':
                    if (context.onPlayAudio) {
                        context.onPlayAudio();
                    }
                    break;
                case 'pause-audio':
                    if (context.onPauseAudio) {
                        context.onPauseAudio();
                    }
                    break;
                case 'unknown':
                    setError('Command not recognized. Please try again.');
                    break;
                default:
                    break;
            }
        } catch (error) {
            console.error('Voice command error:', error);
            setError('Failed to process voice command');
        }
    }, [navigate, context, addCommand, setError, clearError]);

    const startListening = useCallback(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setError('Speech recognition is not supported in this browser');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setListening(true);
            clearError();
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            handleVoiceCommand(transcript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setError(`Speech recognition error: ${event.error}`);
            setListening(false);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognition.start();
    }, [setListening, handleVoiceCommand, setError, clearError]);

    const stopListening = useCallback(() => {
        setListening(false);
    }, [setListening]);

    return {
        isListening,
        startListening,
        stopListening
    };
};
