import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const createDatabase = async () => {
    try {
        console.log('🔧 Starting database setup...\n');

        // Connect to MySQL server without specifying a database
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log('✅ Connected to MySQL server');

        const dbName = process.env.DB_NAME || 'book_reading_app';

        // Check if database exists
        const [databases] = await connection.query(
            'SHOW DATABASES LIKE ?',
            [dbName]
        );

        if (databases.length > 0) {
            console.log(`ℹ️  Database '${dbName}' already exists`);
        } else {
            // Create database
            await connection.query(`CREATE DATABASE ${dbName}`);
            console.log(`✅ Database '${dbName}' created successfully`);
        }

        await connection.end();
        console.log('\n✨ Database setup completed!\n');
        process.exit(0);
    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        console.error('\n💡 Troubleshooting tips:');
        console.error('   1. Make sure MySQL server is running');
        console.error('   2. Check your .env file for correct credentials');
        console.error('   3. Verify the MySQL user has CREATE DATABASE privileges\n');
        process.exit(1);
    }
};

createDatabase();
