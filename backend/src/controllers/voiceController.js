// @desc    Process voice commands
// @route   POST /api/voice/command
// @access  Private
export const processVoiceCommand = async (req, res) => {
    try {
        const { command, context } = req.body;

        // Simple command processing for demo
        const response = {
            command,
            action: null,
            data: null
        };

        const lowercaseCommand = command.toLowerCase().trim();

        // Navigation commands
        if (lowercaseCommand.includes('go to library') || lowercaseCommand.includes('open library')) {
            response.action = 'navigate';
            response.data = { route: '/library' };
        } else if (lowercaseCommand.includes('go to marketplace') || lowercaseCommand.includes('open marketplace')) {
            response.action = 'navigate';
            response.data = { route: '/marketplace' };
        } else if (lowercaseCommand.includes('go to profile') || lowercaseCommand.includes('open profile')) {
            response.action = 'navigate';
            response.data = { route: '/profile' };
        } else if (lowercaseCommand.includes('go home')) {
            response.action = 'navigate';
            response.data = { route: '/' };
        }
        // Search commands
        else if (lowercaseCommand.includes('search for') || lowercaseCommand.includes('find')) {
            const searchQuery = lowercaseCommand.replace(/search for|find/g, '').trim();
            response.action = 'search';
            response.data = { query: searchQuery };
        }
        // Reading commands
        else if (lowercaseCommand.includes('next page')) {
            response.action = 'next-page';
        } else if (lowercaseCommand.includes('previous page') || lowercaseCommand.includes('last page')) {
            response.action = 'previous-page';
        } else if (lowercaseCommand.includes('play audio') || lowercaseCommand.includes('start audio')) {
            response.action = 'play-audio';
        } else if (lowercaseCommand.includes('pause audio') || lowercaseCommand.includes('stop audio')) {
            response.action = 'pause-audio';
        } else {
            response.action = 'unknown';
            response.data = { message: 'Command not recognized' };
        }

        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
