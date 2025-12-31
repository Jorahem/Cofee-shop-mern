const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log('\x1b[33m%s\x1b[0m', '⚠️  MongoDB connection failed - Running in DEMO mode without database');
        console.log('\x1b[33m%s\x1b[0m', 'To enable full functionality, install MongoDB or use MongoDB Atlas');
        // Don't exit - allow app to run in demo mode
    }
};

module.exports = connectDB;

