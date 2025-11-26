import { User, Book, Category, Author, BookAuthor, MarketplaceListing, sequelize } from '../models/index.js';

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        await sequelize.authenticate();

        // Create admin user
        const admin = await User.create({
            email: 'admin@bookapp.com',
            password: 'admin123',
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin'
        });

        // Create test users
        const user1 = await User.create({
            email: 'john@example.com',
            password: 'password123',
            firstName: 'John',
            lastName: 'Doe'
        });

        const user2 = await User.create({
            email: 'jane@example.com',
            password: 'password123',
            firstName: 'Jane',
            lastName: 'Smith'
        });

        console.log('✅ Users created');

        // Create categories
        const categories = await Category.bulkCreate([
            { name: 'Fiction', description: 'Fictional stories and novels', slug: 'fiction' },
            { name: 'Non-Fiction', description: 'Real-world topics and facts', slug: 'non-fiction' },
            { name: 'Science Fiction', description: 'Science and technology based fiction', slug: 'sci-fi' },
            { name: 'Mystery', description: 'Mystery and thriller books', slug: 'mystery' },
            { name: 'Romance', description: 'Love and relationship stories', slug: 'romance' },
            { name: 'Biography', description: 'Life stories of real people', slug: 'biography' },
            { name: 'Self-Help', description: 'Personal development books', slug: 'self-help' },
            { name: 'History', description: 'Historical events and periods', slug: 'history' }
        ]);

        console.log('✅ Categories created');

        // Create authors
        const authors = await Author.bulkCreate([
            { name: 'Jane Austen', bio: 'English novelist known for her romantic fiction', nationality: 'British' },
            { name: 'George Orwell', bio: 'English novelist and essayist', nationality: 'British' },
            { name: 'Isaac Asimov', bio: 'American science fiction writer', nationality: 'American' },
            { name: 'Agatha Christie', bio: 'English detective novelist', nationality: 'British' },
            { name: 'Stephen King', bio: 'American horror and thriller author', nationality: 'American' },
            { name: 'J.K. Rowling', bio: 'British author of fantasy novels', nationality: 'British' },
            { name: 'Malcolm Gladwell', bio: 'Canadian journalist and author', nationality: 'Canadian' },
            { name: 'Yuval Noah Harari', bio: 'Israeli historian and author', nationality: 'Israeli' }
        ]);

        console.log('✅ Authors created');

        // Create books
        const books = await Book.bulkCreate([
            {
                title: 'Pride and Prejudice',
                description: 'A romantic novel of manners written by Jane Austen. The book follows the character Elizabeth Bennet as she deals with issues of manners, upbringing, morality, education, and marriage.',
                isbn: '9780141439518',
                language: 'en',
                publishedDate: new Date('1813-01-28'),
                coverImage: 'https://covers.openlibrary.org/b/id/8235675-L.jpg',
                fileType: 'pdf',
                pageCount: 432,
                rating: 4.26,
                categoryId: categories[0].id,
                publisher: 'Penguin Classics',
                isFree: true
            },
            {
                title: '1984',
                description: 'A dystopian social science fiction novel and cautionary tale. The book is set in Airstrip One, a province of the superstate Oceania in a world of perpetual war, omnipresent government surveillance, and public manipulation.',
                isbn: '9780451524935',
                language: 'en',
                publishedDate: new Date('1949-06-08'),
                coverImage: 'https://covers.openlibrary.org/b/id/7222246-L.jpg',
                fileType: 'epub',
                pageCount: 328,
                rating: 4.19,
                categoryId: categories[0].id,
                publisher: 'Signet Classic',
                isFree: true
            },
            {
                title: 'Foundation',
                description: 'A science fiction novel about the fall of the Galactic Empire and the establishment of the Foundation to preserve knowledge.',
                isbn: '9780553293357',
                language: 'en',
                publishedDate: new Date('1951-01-01'),
                coverImage: 'https://covers.openlibrary.org/b/id/8232977-L.jpg',
                fileType: 'pdf',
                pageCount: 255,
                rating: 4.13,
                categoryId: categories[2].id,
                publisher: 'Bantam Spectra',
                isFree: true
            },
            {
                title: 'Murder on the Orient Express',
                description: 'A detective novel featuring Hercule Poirot investigating a murder on the famous train.',
                isbn: '9780062693662',
                language: 'en',
                publishedDate: new Date('1934-01-01'),
                coverImage: 'https://covers.openlibrary.org/b/id/8231572-L.jpg',
                fileType: 'epub',
                pageCount: 256,
                rating: 4.20,
                categoryId: categories[3].id,
                publisher: 'William Morrow',
                isFree: true
            },
            {
                title: 'The Shining',
                description: 'A horror novel about a family that moves into an isolated hotel with a sinister past.',
                isbn: '9780307743657',
                language: 'en',
                publishedDate: new Date('1977-01-28'),
                coverImage: 'https://covers.openlibrary.org/b/id/8234166-L.jpg',
                fileType: 'pdf',
                pageCount: 447,
                rating: 4.23,
                categoryId: categories[3].id,
                publisher: 'Doubleday',
                isFree: false
            },
            {
                title: 'Thinking, Fast and Slow',
                description: 'A groundbreaking tour of the mind explaining the two systems that drive the way we think.',
                isbn: '9780374533557',
                language: 'en',
                publishedDate: new Date('2011-10-25'),
                coverImage: 'https://covers.openlibrary.org/b/id/7884857-L.jpg',
                fileType: 'pdf',
                pageCount: 499,
                rating: 4.17,
                categoryId: categories[1].id,
                publisher: 'Farrar, Straus and Giroux',
                isFree: false
            },
            {
                title: 'Sapiens: A Brief History of Humankind',
                description: 'An exploration of the history and impact of Homo sapiens on the world.',
                isbn: '9780062316110',
                language: 'en',
                publishedDate: new Date('2011-01-01'),
                coverImage: 'https://covers.openlibrary.org/b/id/8235847-L.jpg',
                fileType: 'epub',
                pageCount: 443,
                rating: 4.40,
                categoryId: categories[7].id,
                publisher: 'Harper',
                isFree: false
            },
            {
                title: 'The 7 Habits of Highly Effective People',
                description: 'A self-help book presenting an approach to being effective in attaining goals.',
                isbn: '9781982137274',
                language: 'en',
                publishedDate: new Date('1989-08-15'),
                coverImage: 'https://covers.openlibrary.org/b/id/8231613-L.jpg',
                fileType: 'pdf',
                pageCount: 381,
                rating: 4.09,
                categoryId: categories[6].id,
                publisher: 'Simon & Schuster',
                isFree: true
            }
        ]);

        console.log('✅ Books created');

        // Create book-author relationships
        await BookAuthor.bulkCreate([
            { bookId: books[0].id, authorId: authors[0].id }, // Pride and Prejudice - Jane Austen
            { bookId: books[1].id, authorId: authors[1].id }, // 1984 - George Orwell
            { bookId: books[2].id, authorId: authors[2].id }, // Foundation - Isaac Asimov
            { bookId: books[3].id, authorId: authors[3].id }, // Murder - Agatha Christie
            { bookId: books[4].id, authorId: authors[4].id }, // The Shining - Stephen King
            { bookId: books[6].id, authorId: authors[7].id }  // Sapiens - Yuval Noah Harari
        ]);

        console.log('✅ Book-Author relationships created');

        // Create marketplace listings
        await MarketplaceListing.bulkCreate([
            {
                bookId: books[4].id,
                sellerId: user1.id,
                price: 12.99,
                condition: 'like-new',
                listingType: 'sell',
                status: 'active',
                description: 'Barely read copy in excellent condition'
            },
            {
                bookId: books[5].id,
                sellerId: user2.id,
                price: 15.50,
                condition: 'good',
                listingType: 'sell',
                status: 'active',
                description: 'Well-maintained hardcover edition'
            },
            {
                bookId: books[6].id,
                sellerId: user1.id,
                price: 18.00,
                condition: 'excellent',
                listingType: 'sell',
                status: 'active',
                description: 'Like new, read once'
            }
        ]);

        console.log('✅ Marketplace listings created');

        console.log('✨ Database seeding completed successfully!');
        console.log('\n📝 Sample credentials:');
        console.log('   Admin: admin@bookapp.com / admin123');
        console.log('   User: john@example.com / password123');
        console.log('   User: jane@example.com / password123\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedDatabase();
