const { ObjectId } = require('mongodb');
const { getDB } = require('./db');

const COLLECTION_NAME = 'users';

/**
 * CREATE: Insert a new user document
 * @param {Object} userData - User data to insert
 * @returns {Object} Inserted user document with ID
 */
async function createUser(userData) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);
    
    // Validate required fields
    if (!userData.name || !userData.email) {
      throw new Error('Name and email are required fields');
    }

    const result = await collection.insertOne({
      name: userData.name,
      email: userData.email,
      phone: userData.phone || null,
      age: userData.age || null,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    return {
      _id: result.insertedId,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

/**
 * READ: Get a single user by ID
 * @param {string} userId - User ID
 * @returns {Object} User document
 */
async function getUserById(userId) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);
    
    const user = await collection.findOne({
      _id: new ObjectId(userId)
    });

    if (!user) {
      throw new Error(`User with ID ${userId} not found`);
    }

    return user;
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
}

/**
 * READ: Get all users with optional filtering
 * @param {Object} filter - Optional filter criteria
 * @param {number} limit - Maximum number of results
 * @returns {Array} Array of user documents
 */
async function getAllUsers(filter = {}, limit = 100) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);
    
    const users = await collection
      .find(filter)
      .limit(limit)
      .toArray();

    return users;
  } catch (error) {
    console.error('Error getting all users:', error);
    throw error;
  }
}

/**
 * READ: Search users by email
 * @param {string} email - User email
 * @returns {Object} User document
 */
async function getUserByEmail(email) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);
    
    const user = await collection.findOne({ email });

    if (!user) {
      throw new Error(`User with email ${email} not found`);
    }

    return user;
  } catch (error) {
    console.error('Error getting user by email:', error);
    throw error;
  }
}

/**
 * UPDATE: Update user document by ID
 * @param {string} userId - User ID
 * @param {Object} updateData - Fields to update
 * @returns {Object} Updated user document
 */
async function updateUser(userId, updateData) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);

    // Prepare update object with updatedAt timestamp
    const updateObject = {
      $set: {
        ...updateData,
        updatedAt: new Date()
      }
    };

    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(userId) },
      updateObject,
      { returnDocument: 'after' } // Return updated document
    );

    if (!result.value) {
      throw new Error(`User with ID ${userId} not found`);
    }

    return result.value;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

/**
 * DELETE: Delete user by ID
 * @param {string} userId - User ID
 * @returns {Object} Deletion result
 */
async function deleteUser(userId) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);

    const result = await collection.deleteOne({
      _id: new ObjectId(userId)
    });

    if (result.deletedCount === 0) {
      throw new Error(`User with ID ${userId} not found`);
    }

    return {
      success: true,
      message: `User ${userId} deleted successfully`,
      deletedCount: result.deletedCount
    };
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}

/**
 * DELETE: Delete multiple users by filter
 * @param {Object} filter - Filter criteria
 * @returns {Object} Deletion result
 */
async function deleteUsers(filter) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);

    const result = await collection.deleteMany(filter);

    return {
      success: true,
      message: `${result.deletedCount} users deleted`,
      deletedCount: result.deletedCount
    };
  } catch (error) {
    console.error('Error deleting users:', error);
    throw error;
  }
}

/**
 * Utility: Count users
 * @param {Object} filter - Optional filter criteria
 * @returns {number} Count of users
 */
async function countUsers(filter = {}) {
  try {
    const db = getDB();
    const collection = db.collection(COLLECTION_NAME);
    
    const count = await collection.countDocuments(filter);
    return count;
  } catch (error) {
    console.error('Error counting users:', error);
    throw error;
  }
}

module.exports = {
  createUser,
  getUserById,
  getAllUsers,
  getUserByEmail,
  updateUser,
  deleteUser,
  deleteUsers,
  countUsers
};
