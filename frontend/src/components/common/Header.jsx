import { Link, useNavigate } from 'react-router-dom';
import { Book, ShoppingCart } from 'iconsax-react';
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
                            <Book size={32} color="#ffffff" variant="outline" />
                        </div>
                        <span className="text-2xl font-display font-bold gradient-text">BookVoice</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to="/library" className="text-cream hover:text-primary-400 font-medium transition">
                            Library
                        </Link>
                        <Link to="/marketplace" className="text-cream hover:text-primary-400 font-medium transition">
                            Marketplace
                        </Link>
                        {isAuthenticated && (
                            <>
                                <Link to="/profile" className="text-cream hover:text-primary-400 font-medium transition">
                                    Profile
                                </Link>
                                {user?.role === 'admin' && (
                                    <a href="/admin" className="text-secondary-300 hover:text-secondary-400 font-medium transition">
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
                                <ShoppingCart size={24} color="#ffffff" variant="outline" />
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
                                <span className="hidden md:block text-sm text-cream">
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
