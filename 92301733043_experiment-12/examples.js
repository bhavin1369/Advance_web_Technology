/**
 * Example usage of CRUD operations
 * Run with: node examples.js
 */

require('dotenv').config();
const { connectDB, disconnectDB } = require('./db');
const {
  createUser,
  getUserById,
  getAllUsers,
  getUserByEmail,
  updateUser,
  deleteUser,
  countUsers
} = require('./crud');

async function runExamples() {
  try {
    console.log('=== MongoDB CRUD Examples ===\n');

    // Connect to database
    await connectDB();

    // ==================== CREATE ====================
    console.log('1. CREATE - Adding new users...');
    const user1 = await createUser({
      name: 'Alice Johnson',
      email: 'alice@example.com',
      phone: '555-0101',
      age: 28
    });
    console.log('✓ Created user:', user1._id);

    const user2 = await createUser({
      name: 'Bob Smith',
      email: 'bob@example.com',
      phone: '555-0102',
      age: 35
    });
    console.log('✓ Created user:', user2._id);

    const user3 = await createUser({
      name: 'Carol White',
      email: 'carol@example.com',
      phone: '555-0103',
      age: 22
    });
    console.log('✓ Created user:', user3._id);

    // ==================== READ ====================
    console.log('\n2. READ - Fetching users...');

    // Get all users
    const allUsers = await getAllUsers({}, 10);
    console.log(`✓ Found ${allUsers.length} users`);

    // Get user by ID
    const userById = await getUserById(user1._id.toString());
    console.log(`✓ Got user by ID: ${userById.name}`);

    // Get user by email
    const userByEmail = await getUserByEmail('bob@example.com');
    console.log(`✓ Got user by email: ${userByEmail.name}`);

    // Count users
    const count = await countUsers();
    console.log(`✓ Total users in database: ${count}`);

    // ==================== UPDATE ====================
    console.log('\n3. UPDATE - Modifying user data...');
    const updatedUser = await updateUser(user1._id.toString(), {
      age: 29,
      phone: '555-0999'
    });
    console.log(`✓ Updated user: ${updatedUser.name}, age: ${updatedUser.age}`);

    // ==================== DELETE ====================
    console.log('\n4. DELETE - Removing users...');
    
    // Delete single user
    const deleteResult = await deleteUser(user3._id.toString());
    console.log(`✓ ${deleteResult.message}`);

    // Count remaining users
    const finalCount = await countUsers();
    console.log(`✓ Users remaining: ${finalCount}`);

    console.log('\n=== Examples completed successfully ===');

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    // Disconnect from database
    await disconnectDB();
  }
}

// Run examples
runExamples();
