import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="glass mt-20 border-t border-white/20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-4 gradient-text">BookVoice</h3>
                        <p className="text-gray-600 text-sm">
                            Your global library with voice commands and marketplace for buying, selling, and exchanging books.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/library" className="text-gray-600 hover:text-primary-600 transition">Browse Library</Link></li>
                            <li><Link to="/marketplace" className="text-gray-600 hover:text-primary-600 transition">Marketplace</Link></li>
                            <li><Link to="/about" className="text-gray-600 hover:text-primary-600 transition">About Us</Link></li>
                            <li><Link to="/contact" className="text-gray-600 hover:text-primary-600 transition">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/help" className="text-gray-600 hover:text-primary-600 transition">Help Center</Link></li>
                            <li><Link to="/terms" className="text-gray-600 hover:text-primary-600 transition">Terms of Service</Link></li>
                            <li><Link to="/privacy" className="text-gray-600 hover:text-primary-600 transition">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Features */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>✨ Voice Commands</li>
                            <li>📚 Global Library</li>
                            <li>🛒 Marketplace</li>
                            <li>🎧 Audio Books</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
                    <p>&copy; {new Date().getFullYear()} BookVoice. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
