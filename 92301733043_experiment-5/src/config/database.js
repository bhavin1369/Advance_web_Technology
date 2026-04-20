import mongoose from 'mongoose';
import { config } from './config.js';

class Database {
  constructor() {
    this.connected = false;
  }

  async connect() {
    try {
      if (this.connected) return;

      const options = {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        retryWrites: true,
        w: 'majority',
      };

      await mongoose.connect(config.mongoUri, options);
      this.connected = true;

      console.log('✅ MongoDB connected successfully');

      // Connection event handlers
      mongoose.connection.on('disconnected', () => {
        console.log('⚠️ MongoDB disconnected');
        this.connected = false;
      });

      mongoose.connection.on('error', (err) => {
        console.error('❌ MongoDB error:', err);
      });
    } catch (error) {
      console.error('❌ MongoDB connection failed:', error.message);
      process.exit(1);
    }
  }

  async disconnect() {
    try {
      await mongoose.disconnect();
      this.connected = false;
      console.log('✅ MongoDB disconnected');
    } catch (error) {
      console.error('❌ Error disconnecting from MongoDB:', error.message);
    }
  }
}

export default new Database();
