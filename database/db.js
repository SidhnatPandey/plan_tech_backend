const mongoose = require('mongoose');
const env = require('dotenv');
env.config();

const dbURI = process.env.DB_URI || 'mongodb://localhost:27017/mydatabase';

const dbConnection = async () => {
    mongoose.connect(dbURI)
    .then(() => {
        console.log('Database connected Successfully!');
    })
    .catch((err) => {
        console.log('Database connection failed:', err);
    })
}

module.exports = dbConnection;