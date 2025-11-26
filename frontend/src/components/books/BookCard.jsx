import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
    return (
        <Link to={`/books/${book.id}`} className="book-card group">
            <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200">
                {book.coverImage ? (
                    <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                            e.target.style.display = 'none';
                        }}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-white text-sm line-clamp-3">{book.description}</p>
                </div>

                {/* Badge for free/paid */}
                {book.isFree && (
                    <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        Free
                    </span>
                )}

                {/* Rating */}
                {book.rating > 0 && (
                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span>{book.rating}</span>
                    </div>
                )}
            </div>

            <div className="mt-3">
                <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition">
                    {book.title}
                </h3>
                {book.authors && book.authors.length > 0 && (
                    <p className="text-sm text-gray-600 mt-1">
                        {book.authors.map(a => a.name).join(', ')}
                    </p>
                )}
                <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">{book.pageCount} pages</span>
                    {book.audioUrl && (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                            🎧 Audio
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
