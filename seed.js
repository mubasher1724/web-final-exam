const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Laptop',
    price: 999.99,
    category: 'Electronics',
    image: '/images/laptop.jpg',
    description: 'High-performance laptop for work and gaming.'
  },
  {
    name: 'Smartphone',
    price: 699.99,
    category: 'Electronics',
    image: '/images/smartphone.jpg',
    description: 'Latest smartphone with advanced features.'
  },
  {
    name: 'T-Shirt',
    price: 19.99,
    category: 'Clothing',
    image: '/images/tshirt.jpg',
    description: 'Comfortable cotton t-shirt.'
  },
  {
    name: 'Book',
    price: 14.99,
    category: 'Books',
    image: '/images/book.jpg',
    description: 'Bestselling novel.'
  },
  {
    name: 'Headphones',
    price: 149.99,
    category: 'Electronics',
    image: '/images/headphones.jpg',
    description: 'Noise-cancelling wireless headphones.'
  },
  {
    name: 'Shoes',
    price: 79.99,
    category: 'Clothing',
    image: '/images/shoes.jpg',
    description: 'Comfortable running shoes.'
  },
  {
    name: 'Tablet',
    price: 399.99,
    category: 'Electronics',
    image: '/images/tablet.jpg',
    description: 'Portable tablet for entertainment.'
  },
  {
    name: 'Watch',
    price: 249.99,
    category: 'Accessories',
    image: '/images/watch.jpg',
    description: 'Elegant wristwatch.'
  },
  {
    name: 'Camera',
    price: 599.99,
    category: 'Electronics',
    image: '/images/camera.jpg',
    description: 'Digital camera for photography enthusiasts.'
  },
  {
    name: 'Backpack',
    price: 49.99,
    category: 'Accessories',
    image: '/images/backpack.jpg',
    description: 'Durable backpack for daily use.'
  },
  {
    name: 'Mouse',
    price: 29.99,
    category: 'Electronics',
    image: '/images/mouse.jpg',
    description: 'Wireless computer mouse.'
  },
  {
    name: 'Keyboard',
    price: 89.99,
    category: 'Electronics',
    image: '/images/keyboard.jpg',
    description: 'Mechanical keyboard for typing.'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted');

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();