import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    listingId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'MarketplaceListings',
            key: 'id'
        }
    },
    buyerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'),
        defaultValue: 'pending'
    },
    paymentInfo: {
        type: DataTypes.JSON,
        defaultValue: {
            method: 'mock',
            transactionId: null,
            paidAt: null
        }
    },
    shippingInfo: {
        type: DataTypes.JSON,
        defaultValue: {
            address: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
            trackingNumber: null
        }
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: true
});

export default Order;
