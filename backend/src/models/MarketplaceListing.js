import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const MarketplaceListing = sequelize.define('MarketplaceListing', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    bookId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Books',
            key: 'id'
        }
    },
    sellerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            min: 0
        }
    },
    condition: {
        type: DataTypes.ENUM('new', 'like-new', 'excellent', 'good', 'fair'),
        defaultValue: 'good'
    },
    listingType: {
        type: DataTypes.ENUM('sell', 'exchange'),
        defaultValue: 'sell'
    },
    status: {
        type: DataTypes.ENUM('active', 'sold', 'cancelled', 'pending'),
        defaultValue: 'active'
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    images: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    exchangePreferences: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: true
});

export default MarketplaceListing;
