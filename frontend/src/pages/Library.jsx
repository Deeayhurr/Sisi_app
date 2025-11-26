import { useEffect, useState } from 'react';
import { useBookStore } from '../store/bookStore';
import BookGrid from '../components/books/BookGrid';
import Input from '../components/common/Input';

export default function Library() {
    const { books, loading, pagination, filters, fetchBooks, setFilters, categories, fetchCategories } = useBookStore();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchBooks();
        fetchCategories();
    }, [fetchBooks, fetchCategories]);

    const handleSearch = (e) => {
        e.preventDefault();
        setFilters({ search: searchTerm, page: 1 });
        fetchBooks({ search: searchTerm, page: 1 });
    };

    const handleCategoryFilter = (categoryId) => {
        setFilters({ category: categoryId, page: 1 });
        fetchBooks({ category: categoryId, page: 1 });
    };

    const handlePageChange = (page) => {
        setFilters({ page });
        fetchBooks({ page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                    Global Library
                </h1>
                <p className="text-gray-600 text-lg">
                    Explore thousands of books from around the world
                </p>
            </div>

            {/* Search Bar */}
            <div className="mb-8">
                <form onSubmit={handleSearch} className="max-w-2xl">
                    <div className="flex space-x-2">
                        <Input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search books by title or description..."
                            className="flex-1"
                        />
                        <button type="submit" className="btn-primary">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </div>
                </form>
            </div>

            {/* Category Filter */}
            {categories && categories.length > 0 && (
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => handleCategoryFilter('')}
                            className={`px-4 py-2 rounded-lg font-medium transition ${!filters.category
                                    ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            All Categories
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryFilter(cat.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition ${filters.category === cat.id
                                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Books Grid */}
            <BookGrid books={books} loading={loading} />

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="mt-12 flex justify-center items-center space-x-2">
                    <button
                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                        className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2 text-gray-600">
                        Page {pagination.currentPage} of {pagination.totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages}
                        className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
