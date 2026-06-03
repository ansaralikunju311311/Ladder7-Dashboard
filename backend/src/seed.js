require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/userModel');
const connectDB = require('./config/db');

const importData = async () => {
  try {
    console.log('Connecting to database...');
    await connectDB();

    console.log('Fetching users from JSONPlaceholder...');
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`Failed to fetch mock data: ${response.statusText}`);
    }
    const externalUsers = await response.json();

    const roles = ['Admin', 'Manager', 'User'];
    const statuses = ['ACTIVE', 'INACTIVE'];

    const seedUsers = externalUsers.map((user, idx) => {
      return {
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
        company: user.company?.name || 'Ladder 7',
        role: roles[idx % roles.length],
        status: statuses[idx % statuses.length],
        createdAt: new Date(Date.now() - idx * 2 * 24 * 60 * 60 * 1000),
      };
    });

    await User.deleteMany();
    console.log('Existing users database cleared.');

    await User.insertMany(seedUsers);
    console.log(`Seeded ${seedUsers.length} users successfully from JSONPlaceholder.`);

    await mongoose.connection.close();
    console.log('Database connection closed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    try {
      await mongoose.connection.close();
    } catch (_) {}
    process.exit(1);
  }
};

importData();
