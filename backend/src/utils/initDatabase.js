import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Creates the database if it doesn't exist
 * @returns {Promise<void>}
 */
export const createDatabaseIfNotExists = async () => {
    const dbName = process.env.DB_NAME || 'book_reading_app';
    const dbHost = process.env.DB_HOST || 'localhost';
    const dbPort = process.env.DB_PORT || 3306;
    const dbUser = process.env.DB_USER || 'root';
    const dbPassword = process.env.DB_PASSWORD || '';

    let connection;

    try {
        // Connect to MySQL without specifying a database
        connection = await mysql.createConnection({
            host: dbHost,
            port: dbPort,
            user: dbUser,
            password: dbPassword
        });

        console.log('🔍 Checking if database exists...');

        // Check if database exists
        const [databases] = await connection.query(
            'SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?',
            [dbName]
        );

        if (databases.length === 0) {
            // Database doesn't exist, create it
            console.log(`📦 Database '${dbName}' not found. Creating...`);
            await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
            console.log(`✅ Database '${dbName}' created successfully`);
        } else {
            console.log(`✅ Database '${dbName}' already exists`);
        }

    } catch (error) {
        console.error('❌ Error creating database:', error.message);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
};
