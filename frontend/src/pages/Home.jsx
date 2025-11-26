import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookStore } from '../store/bookStore';
import BookGrid from '../components/books/BookGrid';

export default function Home() {
    const { featuredBooks, fetchFeaturedBooks } = useBookStore();

    useEffect(() => {
        fetchFeaturedBooks();
    }, [fetchFeaturedBooks]);

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-slide-up">
                            <span className="gradient-text">Read Books</span>
                            <br />
                            with Your Voice
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            Access a global library, use voice commands for hands-free reading,
                            and buy or sell books in our thriving marketplace.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <Link to="/library" className="btn-primary">
                                Explore Library
                            </Link>
                            <Link to="/marketplace" className="btn-secondary">
                                Visit Marketplace
                            </Link>
                        </div>
                    </div>

                    {/* Floating elements */}
                    <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 rounded-full blur-3xl opacity-50 animate-float"></div>
                    <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary-200 rounded-full blur-3xl opacity-50 animate-float" style={{ animationDelay: '1s' }}></div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12 gradient-text">
                        Amazing Features
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Voice Commands */}
                        <div className="card text-center group hover:scale-105">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Voice Commands</h3>
                            <p className="text-gray-600">Navigate, search, and read hands-free with natural voice commands</p>
                        </div>

                        {/* Global Library */}
                        <div className="card text-center group hover:scale-105">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Global Library</h3>
                            <p className="text-gray-600">Access diverse content from around the world in multiple languages</p>
                        </div>

                        {/* Marketplace */}
                        <div className="card text-center group hover:scale-105">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Marketplace</h3>
                            <p className="text-gray-600">Buy, sell, and exchange books with readers worldwide</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Books Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text">
                            Featured Books
                        </h2>
                        <Link to="/library" className="btn-outline">
                            View All
                        </Link>
                    </div>
                    <BookGrid books={featuredBooks} loading={!featuredBooks || featuredBooks.length === 0} />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="glass rounded-3xl p-12 md:p-16 text-center bg-gradient-to-br from-primary-50 to-secondary-50">
                        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 gradient-text">
                            Start Your Reading Journey Today
                        </h2>
                        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                            Join thousands of readers enjoying our voice-enabled platform
                        </p>
                        <Link to="/register" className="btn-primary btn text-lg">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
