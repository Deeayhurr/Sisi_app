import sequelize from '../config/database.js';
import User from './User.js';
import Book from './Book.js';
import Category from './Category.js';
import Author from './Author.js';
import BookAuthor from './BookAuthor.js';
import MarketplaceListing from './MarketplaceListing.js';
import Order from './Order.js';
import Review from './Review.js';
import ReadingProgress from './ReadingProgress.js';

// Category - Book relationship
Category.hasMany(Book, { foreignKey: 'categoryId', as: 'books' });
Book.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Book - Author many-to-many relationship
Book.belongsToMany(Author, { through: BookAuthor, foreignKey: 'bookId', as: 'authors' });
Author.belongsToMany(Book, { through: BookAuthor, foreignKey: 'authorId', as: 'books' });

// User - MarketplaceListing relationship
User.hasMany(MarketplaceListing, { foreignKey: 'sellerId', as: 'listings' });
MarketplaceListing.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

// Book - MarketplaceListing relationship
Book.hasMany(MarketplaceListing, { foreignKey: 'bookId', as: 'listings' });
MarketplaceListing.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

// MarketplaceListing - Order relationship
MarketplaceListing.hasMany(Order, { foreignKey: 'listingId', as: 'orders' });
Order.belongsTo(MarketplaceListing, { foreignKey: 'listingId', as: 'listing' });

// User - Order relationship (as buyer)
User.hasMany(Order, { foreignKey: 'buyerId', as: 'purchases' });
Order.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });

// Book - Review relationship
Book.hasMany(Review, { foreignKey: 'bookId', as: 'reviews' });
Review.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

// User - Review relationship
User.hasMany(Review, { foreignKey: 'userId', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// User - ReadingProgress relationship
User.hasMany(ReadingProgress, { foreignKey: 'userId', as: 'readingProgress' });
ReadingProgress.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Book - ReadingProgress relationship
Book.hasMany(ReadingProgress, { foreignKey: 'bookId', as: 'readingProgress' });
ReadingProgress.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

export {
    sequelize,
    User,
    Book,
    Category,
    Author,
    BookAuthor,
    MarketplaceListing,
    Order,
    Review,
    ReadingProgress
};
