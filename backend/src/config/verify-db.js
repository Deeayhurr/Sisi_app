import { sequelize, User, Book, Category, Author, MarketplaceListing } from '../models/index.js';

const verifyDatabase = async () => {
    try {
        console.log('🔍 Verifying database setup...\n');

        // Test connection
        await sequelize.authenticate();
        console.log('✅ Database connection successful\n');

        // Count records
        const userCount = await User.count();
        const bookCount = await Book.count();
        const categoryCount = await Category.count();
        const authorCount = await Author.count();
        const listingCount = await MarketplaceListing.count();

        console.log('📊 Database Statistics:');
        console.log(`   Users: ${userCount}`);
        console.log(`   Books: ${bookCount}`);
        console.log(`   Categories: ${categoryCount}`);
        console.log(`   Authors: ${authorCount}`);
        console.log(`   Marketplace Listings: ${listingCount}\n`);

        // Sample book with relationships
        const sampleBook = await Book.findOne({
            include: [
                { model: Category, as: 'category' },
                { model: Author, as: 'authors' }
            ]
        });

        if (sampleBook) {
            console.log('📖 Sample Book:');
            console.log(`   Title: ${sampleBook.title}`);
            console.log(`   Category: ${sampleBook.category?.name}`);
            console.log(`   Authors: ${sampleBook.authors?.map(a => a.name).join(', ')}`);
            console.log(`   ISBN: ${sampleBook.isbn}\n`);
        }

        // Sample users
        const users = await User.findAll({ attributes: ['email', 'role'] });
        console.log('👥 Sample Users:');
        users.forEach(user => {
            console.log(`   ${user.email} (${user.role})`);
        });

        console.log('\n✨ Database verification completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Verification failed:', error.message);
        process.exit(1);
    }
};

verifyDatabase();
