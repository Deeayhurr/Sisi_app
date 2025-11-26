import { sequelize } from '../models/index.js';

const migrate = async () => {
    try {
        console.log('🔄 Starting database migration...');

        await sequelize.authenticate();
        console.log('✅ Database connection established');

        // Create tables (force: false means don't drop existing tables)
        await sequelize.sync({ force: false, alter: true });
        console.log('✅ Database tables created/updated successfully');

        console.log('✨ Migration completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

migrate();
