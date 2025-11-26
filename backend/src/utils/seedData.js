import {
    sequelize,
    User,
    Category,
    Author,
    Book,
    BookAuthor,
    MarketplaceListing,
    Review,
    ReadingProgress
} from '../models/index.js';

/**
 * Seeds the database with sample data
 * @param {boolean} force - If true, drops all tables before seeding
 */
export const seedDatabase = async (force = false) => {
    try {
        console.log('🌱 Starting database seeding...');

        // Sync database (create tables)
        if (force) {
            console.log('⚠️  Force mode: Dropping all tables...');
            await sequelize.sync({ force: true });
        } else {
            await sequelize.sync({ alter: false });
        }

        // Check if data already exists
        const userCount = await User.count();
        if (userCount > 0 && !force) {
            console.log('ℹ️  Database already contains data. Skipping seed.');
            console.log('   Use force=true to reseed the database.');
            return;
        }

        // 1. Create Users
        console.log('👥 Creating users...');
        const users = await User.bulkCreate([
            {
                email: 'admin@bookapp.com',
                password: 'Admin123!',
                firstName: 'Admin',
                lastName: 'User',
                role: 'admin',
                preferences: {
                    voiceCommandsEnabled: true,
                    theme: 'dark',
                    language: 'en'
                }
            },
            {
                email: 'john.doe@example.com',
                password: 'User123!',
                firstName: 'John',
                lastName: 'Doe',
                role: 'user',
                preferences: {
                    voiceCommandsEnabled: true,
                    theme: 'light',
                    language: 'en'
                }
            },
            {
                email: 'jane.smith@example.com',
                password: 'User123!',
                firstName: 'Jane',
                lastName: 'Smith',
                role: 'user',
                preferences: {
                    voiceCommandsEnabled: false,
                    theme: 'dark',
                    language: 'en'
                }
            },
            {
                email: 'alice.wonder@example.com',
                password: 'User123!',
                firstName: 'Alice',
                lastName: 'Wonder',
                role: 'user'
            }
        ], { individualHooks: true }); // Enable hooks to hash passwords

        console.log(`✅ Created ${users.length} users`);

        // 2. Create Categories
        console.log('📚 Creating categories...');
        const categories = await Category.bulkCreate([
            {
                name: 'Fiction',
                slug: 'fiction',
                description: 'Fictional stories and novels'
            },
            {
                name: 'Non-Fiction',
                slug: 'non-fiction',
                description: 'Real-world topics and factual content'
            },
            {
                name: 'Science Fiction',
                slug: 'science-fiction',
                description: 'Futuristic and speculative fiction'
            },
            {
                name: 'Mystery',
                slug: 'mystery',
                description: 'Mystery and detective stories'
            },
            {
                name: 'Romance',
                slug: 'romance',
                description: 'Love stories and romantic fiction'
            },
            {
                name: 'Biography',
                slug: 'biography',
                description: 'Life stories of real people'
            },
            {
                name: 'Self-Help',
                slug: 'self-help',
                description: 'Personal development and improvement'
            },
            {
                name: 'Technology',
                slug: 'technology',
                description: 'Books about technology and programming'
            },
            {
                name: 'History',
                slug: 'history',
                description: 'Historical events and periods'
            },
            {
                name: 'Fantasy',
                slug: 'fantasy',
                description: 'Fantasy and magical worlds'
            }
        ]);

        console.log(`✅ Created ${categories.length} categories`);

        // 3. Create Authors
        console.log('✍️  Creating authors...');
        const authors = await Author.bulkCreate([
            {
                name: 'George Orwell',
                bio: 'English novelist and essayist, journalist and critic.',
                nationality: 'British',
                birthDate: new Date('1903-06-25')
            },
            {
                name: 'Jane Austen',
                bio: 'English novelist known primarily for her six major novels.',
                nationality: 'British',
                birthDate: new Date('1775-12-16')
            },
            {
                name: 'Isaac Asimov',
                bio: 'American writer and professor of biochemistry, known for science fiction.',
                nationality: 'American',
                birthDate: new Date('1920-01-02')
            },
            {
                name: 'Agatha Christie',
                bio: 'English writer known for her detective novels.',
                nationality: 'British',
                birthDate: new Date('1890-09-15')
            },
            {
                name: 'J.K. Rowling',
                bio: 'British author, best known for the Harry Potter series.',
                nationality: 'British',
                birthDate: new Date('1965-07-31')
            },
            {
                name: 'Stephen King',
                bio: 'American author of horror, supernatural fiction, and fantasy.',
                nationality: 'American',
                birthDate: new Date('1947-09-21')
            },
            {
                name: 'Malcolm Gladwell',
                bio: 'Canadian journalist, author, and public speaker.',
                nationality: 'Canadian',
                birthDate: new Date('1963-09-03')
            },
            {
                name: 'Michelle Obama',
                bio: 'American attorney and author, former First Lady of the United States.',
                nationality: 'American',
                birthDate: new Date('1964-01-17')
            },
            {
                name: 'Yuval Noah Harari',
                bio: 'Israeli public intellectual, historian and professor.',
                nationality: 'Israeli',
                birthDate: new Date('1976-02-24')
            },
            {
                name: 'J.R.R. Tolkien',
                bio: 'English writer, poet, and philologist, author of The Lord of the Rings.',
                nationality: 'British',
                birthDate: new Date('1892-01-03')
            }
        ]);

        console.log(`✅ Created ${authors.length} authors`);

        // 4. Create Books
        console.log('📖 Creating books...');
        const books = await Book.bulkCreate([
            {
                title: '1984',
                description: 'A dystopian social science fiction novel and cautionary tale.',
                isbn: '978-0451524935',
                language: 'en',
                publishedDate: new Date('1949-06-08'),
                pageCount: 328,
                rating: 4.7,
                categoryId: categories[0].id, // Fiction
                publisher: 'Secker & Warburg',
                isFree: true,
                downloadCount: 1520
            },
            {
                title: 'Pride and Prejudice',
                description: 'A romantic novel of manners.',
                isbn: '978-0141439518',
                language: 'en',
                publishedDate: new Date('1813-01-28'),
                pageCount: 432,
                rating: 4.6,
                categoryId: categories[4].id, // Romance
                publisher: 'T. Egerton',
                isFree: true,
                downloadCount: 2340
            },
            {
                title: 'Foundation',
                description: 'A science fiction novel about the fall and rise of civilization.',
                isbn: '978-0553293357',
                language: 'en',
                publishedDate: new Date('1951-06-01'),
                pageCount: 255,
                rating: 4.5,
                categoryId: categories[2].id, // Science Fiction
                publisher: 'Gnome Press',
                isFree: true,
                downloadCount: 890
            },
            {
                title: 'Murder on the Orient Express',
                description: 'A detective novel featuring Hercule Poirot.',
                isbn: '978-0062693662',
                language: 'en',
                publishedDate: new Date('1934-01-01'),
                pageCount: 256,
                rating: 4.4,
                categoryId: categories[3].id, // Mystery
                publisher: 'Collins Crime Club',
                isFree: false,
                downloadCount: 1120
            },
            {
                title: 'Harry Potter and the Philosopher\'s Stone',
                description: 'The first novel in the Harry Potter series.',
                isbn: '978-0439708180',
                language: 'en',
                publishedDate: new Date('1997-06-26'),
                pageCount: 309,
                rating: 4.8,
                categoryId: categories[9].id, // Fantasy
                publisher: 'Bloomsbury',
                isFree: false,
                downloadCount: 5670
            },
            {
                title: 'The Shining',
                description: 'A horror novel about a family in an isolated hotel.',
                isbn: '978-0307743657',
                language: 'en',
                publishedDate: new Date('1977-01-28'),
                pageCount: 447,
                rating: 4.3,
                categoryId: categories[0].id, // Fiction
                publisher: 'Doubleday',
                isFree: false,
                downloadCount: 2100
            },
            {
                title: 'Outliers',
                description: 'The Story of Success - examining the factors that contribute to high levels of success.',
                isbn: '978-0316017930',
                language: 'en',
                publishedDate: new Date('2008-11-18'),
                pageCount: 309,
                rating: 4.5,
                categoryId: categories[6].id, // Self-Help
                publisher: 'Little, Brown and Company',
                isFree: false,
                downloadCount: 3200
            },
            {
                title: 'Becoming',
                description: 'A memoir by former First Lady of the United States Michelle Obama.',
                isbn: '978-1524763138',
                language: 'en',
                publishedDate: new Date('2018-11-13'),
                pageCount: 448,
                rating: 4.7,
                categoryId: categories[5].id, // Biography
                publisher: 'Crown Publishing',
                isFree: false,
                downloadCount: 4500
            },
            {
                title: 'Sapiens',
                description: 'A Brief History of Humankind.',
                isbn: '978-0062316097',
                language: 'en',
                publishedDate: new Date('2011-01-01'),
                pageCount: 443,
                rating: 4.6,
                categoryId: categories[8].id, // History
                publisher: 'Harvill Secker',
                isFree: false,
                downloadCount: 3800
            },
            {
                title: 'The Lord of the Rings',
                description: 'An epic high-fantasy novel.',
                isbn: '978-0544003415',
                language: 'en',
                publishedDate: new Date('1954-07-29'),
                pageCount: 1178,
                rating: 4.9,
                categoryId: categories[9].id, // Fantasy
                publisher: 'Allen & Unwin',
                isFree: true,
                downloadCount: 6200
            }
        ]);

        console.log(`✅ Created ${books.length} books`);

        // 5. Create Book-Author relationships
        console.log('🔗 Creating book-author relationships...');
        await BookAuthor.bulkCreate([
            { bookId: books[0].id, authorId: authors[0].id }, // 1984 - George Orwell
            { bookId: books[1].id, authorId: authors[1].id }, // Pride and Prejudice - Jane Austen
            { bookId: books[2].id, authorId: authors[2].id }, // Foundation - Isaac Asimov
            { bookId: books[3].id, authorId: authors[3].id }, // Murder on the Orient Express - Agatha Christie
            { bookId: books[4].id, authorId: authors[4].id }, // Harry Potter - J.K. Rowling
            { bookId: books[5].id, authorId: authors[5].id }, // The Shining - Stephen King
            { bookId: books[6].id, authorId: authors[6].id }, // Outliers - Malcolm Gladwell
            { bookId: books[7].id, authorId: authors[7].id }, // Becoming - Michelle Obama
            { bookId: books[8].id, authorId: authors[8].id }, // Sapiens - Yuval Noah Harari
            { bookId: books[9].id, authorId: authors[9].id }  // LOTR - J.R.R. Tolkien
        ]);

        console.log('✅ Created book-author relationships');

        // 6. Create Marketplace Listings
        console.log('🛒 Creating marketplace listings...');
        const listings = await MarketplaceListing.bulkCreate([
            {
                bookId: books[3].id, // Murder on the Orient Express
                sellerId: users[1].id, // John Doe
                condition: 'like-new',
                price: 12.99,
                description: 'Excellent condition, barely read',
                status: 'active',
                listingType: 'sell'
            },
            {
                bookId: books[4].id, // Harry Potter
                sellerId: users[2].id, // Jane Smith
                condition: 'good',
                price: 15.50,
                description: 'Good condition, some wear on cover',
                status: 'active',
                listingType: 'sell'
            },
            {
                bookId: books[5].id, // The Shining
                sellerId: users[1].id, // John Doe
                condition: 'fair',
                price: 8.99,
                description: 'Readable condition, some pages worn',
                status: 'active',
                listingType: 'sell'
            },
            {
                bookId: books[7].id, // Becoming
                sellerId: users[3].id, // Alice Wonder
                condition: 'new',
                price: 22.00,
                description: 'Brand new, never opened',
                status: 'active',
                listingType: 'sell'
            },
            {
                bookId: books[8].id, // Sapiens
                sellerId: users[2].id, // Jane Smith
                condition: 'like-new',
                price: 18.99,
                description: 'Like new, read once',
                status: 'sold',
                listingType: 'sell'
            }
        ]);

        console.log(`✅ Created ${listings.length} marketplace listings`);

        // 7. Create Reviews
        console.log('⭐ Creating reviews...');
        const reviews = await Review.bulkCreate([
            {
                bookId: books[0].id, // 1984
                userId: users[1].id,
                rating: 5,
                comment: 'A masterpiece! Still relevant today.',
                isVerifiedPurchase: true
            },
            {
                bookId: books[0].id, // 1984
                userId: users[2].id,
                rating: 4,
                comment: 'Great book, but quite dark and depressing.',
                isVerifiedPurchase: true
            },
            {
                bookId: books[4].id, // Harry Potter
                userId: users[1].id,
                rating: 5,
                comment: 'Magical! Started my love for reading.',
                isVerifiedPurchase: true
            },
            {
                bookId: books[4].id, // Harry Potter
                userId: users[3].id,
                rating: 5,
                comment: 'Perfect for all ages. Highly recommend!',
                isVerifiedPurchase: true
            },
            {
                bookId: books[6].id, // Outliers
                userId: users[2].id,
                rating: 4,
                comment: 'Insightful and thought-provoking.',
                isVerifiedPurchase: true
            },
            {
                bookId: books[8].id, // Sapiens
                userId: users[1].id,
                rating: 5,
                comment: 'Mind-blowing perspective on human history.',
                isVerifiedPurchase: true
            },
            {
                bookId: books[9].id, // LOTR
                userId: users[2].id,
                rating: 5,
                comment: 'The greatest fantasy epic ever written!',
                isVerifiedPurchase: true
            }
        ]);

        console.log(`✅ Created ${reviews.length} reviews`);

        // 8. Create Reading Progress
        console.log('📊 Creating reading progress...');
        const progress = await ReadingProgress.bulkCreate([
            {
                userId: users[1].id,
                bookId: books[0].id, // 1984
                currentPage: 328,
                percentage: 100.00,
                isCompleted: true,
                lastAccessed: new Date()
            },
            {
                userId: users[1].id,
                bookId: books[4].id, // Harry Potter
                currentPage: 150,
                percentage: 48.54,
                isCompleted: false,
                lastAccessed: new Date()
            },
            {
                userId: users[2].id,
                bookId: books[9].id, // LOTR
                currentPage: 589,
                percentage: 50.00,
                isCompleted: false,
                lastAccessed: new Date()
            },
            {
                userId: users[2].id,
                bookId: books[0].id, // 1984
                currentPage: 328,
                percentage: 100.00,
                isCompleted: true,
                lastAccessed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
            },
            {
                userId: users[3].id,
                bookId: books[1].id, // Pride and Prejudice
                currentPage: 100,
                percentage: 23.15,
                isCompleted: false,
                lastAccessed: new Date()
            }
        ]);

        console.log(`✅ Created ${progress.length} reading progress records`);

        console.log('\n🎉 Database seeding completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   Users: ${users.length}`);
        console.log(`   Categories: ${categories.length}`);
        console.log(`   Authors: ${authors.length}`);
        console.log(`   Books: ${books.length}`);
        console.log(`   Marketplace Listings: ${listings.length}`);
        console.log(`   Reviews: ${reviews.length}`);
        console.log(`   Reading Progress: ${progress.length}`);
        console.log('\n🔑 Test Credentials:');
        console.log('   Admin: admin@bookapp.com / Admin123!');
        console.log('   User: john.doe@example.com / User123!');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
};
