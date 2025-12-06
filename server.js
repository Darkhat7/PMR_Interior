const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/enquiries', require('./routes/enquiryRoutes'));
app.use('/api/testimonials', require('./routes/testimonialRoutes'));

// Connect to DB
const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI;

        // Try to connect to local first, if fails (or if we want to force memory), use memory server
        // For this environment where mongod is missing, we'll try to use memory server if local fails
        // But since we know it fails, let's just use memory server for reliability in this demo

        try {
            await mongoose.connect(mongoUri);
            console.log('MongoDB Connected (Local)');
        } catch (err) {
            console.log('Local MongoDB failed, trying In-Memory MongoDB...');
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongod = await MongoMemoryServer.create();
            mongoUri = mongod.getUri();
            await mongoose.connect(mongoUri);
            console.log(`MongoDB Connected (In-Memory) at ${mongoUri}`);
        }

        seedAdmin();
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
    }
};

connectDB();

// Seed Admin User
const seedAdmin = async () => {
    try {
        const userExists = await User.findOne({ email: 'admin@pmr.com' });
        if (!userExists) {
            const user = new User({
                email: 'admin@pmr.com',
                password: 'adminpassword123', // In production, use env var
            });
            await user.save();
            console.log('Admin user seeded');
        }
    } catch (error) {
        console.error('Error seeding admin:', error);
    }
};

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
