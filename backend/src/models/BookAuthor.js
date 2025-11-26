import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const BookAuthor = sequelize.define('BookAuthor', {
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
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Authors',
            key: 'id'
        }
    }
}, {
    timestamps: false
});

export default BookAuthor;
