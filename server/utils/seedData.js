require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
const connectDB = require('./config/db');

connectDB();

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();
        await Category.deleteMany();

        console.log('📦 Data cleared!');

        // Create admin user
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@coffeeshop.com',
            password: 'admin123',
            role: 'admin',
        });

        // Create regular user
        await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
        });

        console.log('✅ Users created!');

        // Create categories
        const coffeeCategory = await Category.create({
            name: 'Coffee',
            description: 'Premium coffee beans and blends',
            image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
        });

        const pastryCategory = await Category.create({
            name: 'Pastries',
            description: 'Fresh baked pastries and desserts',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        });

        const merchandiseCategory = await Category.create({
            name: 'Merchandise',
            description: 'Coffee Shop branded merchandise',
            image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400',
        });

        console.log('✅ Categories created!');

        // Create products
        const products = [
            // Coffee products
            {
                name: 'Ethiopian Yirgacheffe',
                description: 'Light roast with floral and citrus notes. Grown in the highlands of Ethiopia, this coffee offers a complex flavor profile with hints of bergamot and jasmine.',
                price: 18.99,
                category: coffeeCategory._id,
                image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800',
                stock: 50,
                featured: true,
                rating: 4.8,
                size: 'Medium',
                tags: ['light roast', 'single origin', 'floral'],
            },
            {
                name: 'Colombian Supremo',
                description: 'Medium roast with a smooth, balanced flavor. Perfect for everyday drinking with notes of caramel and nuts.',
                price: 16.99,
                category: coffeeCategory._id,
                image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800',
                stock: 75,
                featured: true,
                rating: 4.6,
                size: 'Large',
                tags: ['medium roast', 'balanced', 'smooth'],
            },
            {
                name: 'French Roast Dark',
                description: 'Bold dark roast with intense, smoky flavors. Perfect for those who love a strong cup of coffee.',
                price: 15.99,
                category: coffeeCategory._id,
                image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800',
                stock: 60,
                rating: 4.5,
                size: 'Medium',
                tags: ['dark roast', 'bold', 'intense'],
            },
            {
                name: 'Espresso Blend',
                description: 'Rich espresso blend perfect for lattes and cappuccinos. Carefully crafted for optimal crema and flavor.',
                price: 19.99,
                category: coffeeCategory._id,
                image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800',
                stock: 40,
                featured: true,
                rating: 4.9,
                size: 'Small',
                tags: ['espresso', 'blend', 'rich'],
            },
            {
                name: 'Decaf House Blend',
                description: 'Full-flavored decaf coffee for late-night enjoyment. Swiss water processed to retain maximum flavor.',
                price: 17.99,
                category: coffeeCategory._id,
                image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800',
                stock: 30,
                rating: 4.3,
                size: 'Medium',
                tags: ['decaf', 'blend', 'smooth'],
            },

            // Pastry products
            {
                name: 'Chocolate Croissant',
                description: 'Buttery croissant filled with rich dark chocolate. Baked fresh daily with premium French butter.',
                price: 4.99,
                category: pastryCategory._id,
                image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800',
                stock: 100,
                featured: true,
                rating: 4.7,
                size: 'N/A',
                tags: ['pastry', 'chocolate', 'fresh'],
            },
            {
                name: 'Blueberry Muffin',
                description: 'Moist muffin bursting with fresh blueberries. Made with organic ingredients and topped with coarse sugar.',
                price: 3.99,
                category: pastryCategory._id,
                image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800',
                stock: 120,
                rating: 4.5,
                size: 'N/A',
                tags: ['muffin', 'blueberry', 'organic'],
            },
            {
                name: 'Almond Biscotti',
                description: 'Crunchy Italian biscotti with toasted almonds. Perfect for dunking in your coffee.',
                price: 2.99,
                category: pastryCategory._id,
                image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800',
                stock: 80,
                rating: 4.4,
                size: 'N/A',
                tags: ['biscotti', 'almond', 'crunchy'],
            },
            {
                name: 'Cinnamon Roll',
                description: 'Large cinnamon roll with cream cheese frosting. Warm, gooey, and absolutely irresistible.',
                price: 5.99,
                category: pastryCategory._id,
                image: 'https://images.unsplash.com/photo-1626094309830-abbb0c99da4a?w=800',
                stock: 60,
                featured: true,
                rating: 4.9,
                size: 'N/A',
                tags: ['cinnamon', 'sweet', 'frosted'],
            },

            // Merchandise
            {
                name: 'Coffee Shop Mug',
                description: 'Ceramic mug with our signature logo. Dishwasher and microwave safe. 12oz capacity.',
                price: 12.99,
                category: merchandiseCategory._id,
                image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800',
                stock: 150,
                rating: 4.6,
                size: 'N/A',
                tags: ['mug', 'ceramic', 'branded'],
            },
            {
                name: 'Travel Tumbler',
                description: 'Insulated stainless steel tumbler keeps drinks hot or cold for hours. 16oz capacity with leak-proof lid.',
                price: 24.99,
                category: merchandiseCategory._id,
                image: 'https://images.unsplash.com/photo-1602027856299-e5fc2144c8e6?w=800',
                stock: 100,
                featured: true,
                rating: 4.8,
                size: 'N/A',
                tags: ['tumbler', 'insulated', 'travel'],
            },
            {
                name: 'Coffee Shop T-Shirt',
                description: 'Comfortable cotton t-shirt with vintage coffee shop design. Available in multiple sizes.',
                price: 19.99,
                category: merchandiseCategory._id,
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
                stock: 200,
                rating: 4.4,
                size: 'Medium',
                tags: ['apparel', 'cotton', 'vintage'],
            },
        ];

        await Product.insertMany(products);

        console.log('✅ Products created!');
        console.log('🎉 Database seeded successfully!');
        console.log(`\n📧 Admin Login:\nEmail: admin@coffeeshop.com\nPassword: admin123\n`);

        process.exit();
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
