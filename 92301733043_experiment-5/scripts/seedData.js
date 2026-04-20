import mongoose from 'mongoose';
import User from '../src/models/User.js';
import Post from '../src/models/Post.js';
import { config } from '../src/config/config.js';

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.mongoUri);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Cleared existing data');

    // Create sample users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'admin',
        profile: {
          bio: 'Tech enthusiast and writer',
        },
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'user',
        profile: {
          bio: 'Content creator and blogger',
        },
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        role: 'user',
        profile: {
          bio: 'Software developer',
        },
      },
    ]);

    console.log(`Created ${users.length} users`);

    // Create sample posts
    const posts = await Post.create([
      {
        title: 'Getting Started with Node.js',
        description: 'A comprehensive guide to starting your Node.js journey',
        content: 'Node.js is a powerful JavaScript runtime built on Chrome\'s V8 engine. It allows you to build scalable server-side applications. In this post, we\'ll explore the basics of Node.js, including setting up your environment, creating your first server, and building a simple API.',
        author: users[0]._id,
        tags: ['nodejs', 'javascript', 'backend'],
        published: true,
      },
      {
        title: 'Express.js Best Practices',
        description: 'Learn the best practices for building Express applications',
        content: 'Express.js is one of the most popular Node.js frameworks. When building Express applications, it\'s important to follow best practices for security, performance, and maintainability. This post covers middleware usage, error handling, authentication, and more.',
        author: users[1]._id,
        tags: ['express', 'web-development', 'nodejs'],
        published: true,
      },
      {
        title: 'MongoDB Database Design Patterns',
        description: 'Understanding MongoDB schema design and optimization',
        content: 'MongoDB is a flexible NoSQL database that requires thoughtful schema design. In this guide, we\'ll explore different design patterns, indexing strategies, and performance optimization techniques. Understanding these concepts will help you build more efficient applications.',
        author: users[0]._id,
        tags: ['mongodb', 'database', 'backend'],
        published: true,
      },
      {
        title: 'JWT Authentication in Modern Web Apps',
        description: 'Implementing secure JWT-based authentication',
        content: 'JSON Web Tokens (JWT) provide a stateless way to authenticate users. They\'re widely used in modern web applications and APIs. This post explains how JWT works, how to implement it securely, and best practices for token management.',
        author: users[2]._id,
        tags: ['authentication', 'security', 'jwt'],
        published: true,
      },
      {
        title: 'Performance Optimization Tips',
        description: 'Tips and tricks for optimizing web application performance',
        content: 'Performance is crucial for user experience. From server-side caching to front-end optimization, there are many ways to improve your application\'s speed. This post covers various optimization techniques including compression, pagination, indexing, and more.',
        author: users[1]._id,
        tags: ['performance', 'optimization', 'web-development'],
        published: true,
      },
    ]);

    console.log(`Created ${posts.length} posts`);

    // Add some likes and comments to posts
    posts[0].likes.push(users[1]._id, users[2]._id);
    posts[0].comments.push(
      {
        user: users[1]._id,
        text: 'Great tutorial! Very helpful for beginners.',
      },
      {
        user: users[2]._id,
        text: 'Thanks for the clear explanation!',
      }
    );
    await posts[0].save();

    posts[1].likes.push(users[0]._id);
    posts[1].comments.push({
      user: users[0]._id,
      text: 'Perfect guide on Express best practices.',
    });
    await posts[1].save();

    console.log('✅ Database seeding completed successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin User:');
    console.log('  Email: john@example.com');
    console.log('  Password: password123');
    console.log('\nRegular User:');
    console.log('  Email: jane@example.com');
    console.log('  Password: password123');
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
};

seedDatabase();
