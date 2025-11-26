import dotenv from 'dotenv';
import { seedDatabase } from '../utils/seedData.js';
import { createDatabaseIfNotExists } from '../utils/initDatabase.js';

dotenv.config();

/**
 * Main function to run the seeder
 */
const runSeeder = async () => {
    try {
        // Get force flag from command line arguments
        const force = process.argv.includes('--force');

        if (force) {
            console.log('⚠️  Running in FORCE mode - this will drop all existing data!\n');
        }

        // Ensure database exists
        await createDatabaseIfNotExists();

        // Run the seeder
        await seedDatabase(force);

        console.log('\n✅ Seeding process completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Seeding failed:', error);
        process.exit(1);
    }
};

runSeeder();
