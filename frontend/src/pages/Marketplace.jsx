import { useEffect, useState } from 'react';
import { marketplaceService } from '../services/marketplaceService';

export default function Marketplace() {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        try {
            const data = await marketplaceService.getAllListings();
            setListings(data.listings || []);
        } catch (error) {
            console.error('Failed to fetch listings:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                    Marketplace
                </h1>
                <p className="text-gray-600 text-lg">
                    Buy, sell, and exchange books with readers worldwide
                </p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="card animate-pulse">
                            <div className="aspect-[3/4] bg-gray-300 rounded-lg mb-4"></div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-300 rounded"></div>
                                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : listings.length === 0 ? (
                <div className="glass rounded-2xl p-12 text-center">
                    <svg className="w-20 h-20 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No listings available</h3>
                    <p className="text-gray-600">Check back later for new listings</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((listing) => (
                        <div key={listing.id} className="card group">
                            <div className="aspect-[3/4] overflow-hidden rounded-lg mb-4">
                                {listing.book?.coverImage ? (
                                    <img
                                        src={listing.book.coverImage}
                                        alt={listing.book.title}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                                        <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                )}
                            </div>

                            <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition">
                                {listing.book?.title}
                            </h3>

                            <div className="flex items-center justify-between mb-3">
                                <span className="text-2xl font-bold text-primary-600">
                                    ${listing.price}
                                </span>
                                <span className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                                    {listing.condition}
                                </span>
                            </div>

                            {listing.description && (
                                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                    {listing.description}
                                </p>
                            )}

                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                {listing.seller?.firstName} {listing.seller?.lastName}
                            </div>

                            <button className="btn-primary w-full">
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
