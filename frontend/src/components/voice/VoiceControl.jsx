import { useVoiceCommands } from '../../hooks/useVoiceCommands';
import { useVoiceStore } from '../../store/voiceStore';

export default function VoiceControl({ context = {} }) {
    const { isListening, startListening } = useVoiceCommands(context);
    const { error } = useVoiceStore();

    return (
        <div className="fixed bottom-8 right-8 z-50">
            <button
                onClick={startListening}
                disabled={isListening}
                className={`relative group ${isListening
                        ? 'btn-primary animate-pulse'
                        : 'btn-primary hover:scale-110'
                    } rounded-full p-5 shadow-2xl`}
                aria-label="Voice command"
            >
                {/* Microphone Icon */}
                <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                </svg>

                {/* Listening indicator */}
                {isListening && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                    </span>
                )}

                {/* Tooltip */}
                <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
                    <div className="glass px-4 py-2 rounded-lg text-sm whitespace-nowrap">
                        {isListening ? 'Listening...' : 'Click to speak'}
                    </div>
                </div>
            </button>

            {/* Error display */}
            {error && (
                <div className="absolute bottom-full right-0 mb-20 w-64 glass-dark text-white p-4 rounded-lg animate-fade-in">
                    <p className="text-sm">{error}</p>
                </div>
            )}
        </div>
    );
}
