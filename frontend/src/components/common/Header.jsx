import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCartStore } from '../../store/cartStore';

export default function Header() {
    const navigate = useNavigate();
    const { isAuthenticated, user, logout } = useAuth();
    const { getItemCount } = useCartStore();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="glass sticky top-0 z-40 border-b border-white/20">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="bg-gradient-to-br from-primary-600 to-secondary-600 p-2 rounded-xl group-hover:scale-110 transition-transform">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <span className="text-2xl font-display font-bold gradient-text">BookVoice</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/library" className="text-gray-700 hover:text-primary-600 font-medium transition">
                            Library
                        </Link>
                        <Link to="/marketplace" className="text-gray-700 hover:text-primary-600 font-medium transition">
                            Marketplace
                        </Link>
                        {isAuthenticated && (
                            <>
                                <Link to="/profile" className="text-gray-700 hover:text-primary-600 font-medium transition">
                                    Profile
                                </Link>
                                {user?.role === 'admin' && (
                                    <a href="/admin" className="text-purple-600 hover:text-purple-700 font-medium transition">
                                        Admin
                                    </a>
                                )}
                            </>
                        )}
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        {/* Cart */}
                        {isAuthenticated && (
                            <Link to="/cart" className="relative btn-secondary p-3 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {getItemCount() > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                        {getItemCount()}
                                    </span>
                                )}
                            </Link>
                        )}

                        {/* Auth buttons */}
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-3">
                                <span className="hidden md:block text-sm text-gray-600">
                                    Hi, {user?.firstName}
                                </span>
                                <button onClick={handleLogout} className="btn-outline">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link to="/login" className="btn-secondary">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
