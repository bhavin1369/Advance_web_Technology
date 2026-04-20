import { MongoClient, ObjectId } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = "chat_app";

let db = null;
let client = null;

export async function connectDB() {
  try {
    client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME);

    // Create collections if they don't exist
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map((col) => col.name);

    if (!collectionNames.includes("users")) {
      await db.createCollection("users");
      await db
        .collection("users")
        .createIndex({ socketId: 1 }, { unique: true });
    }

    if (!collectionNames.includes("messages")) {
      await db.createCollection("messages");
      await db.collection("messages").createIndex({ createdAt: 1 });
    }

    if (!collectionNames.includes("private_messages")) {
      await db.createCollection("private_messages");
      await db.collection("private_messages").createIndex({ createdAt: 1 });
    }

    console.log("✓ Connected to MongoDB");
    return db;
  } catch (error) {
    console.error("✗ MongoDB connection failed:", error);
    process.exit(1);
  }
}

export function getDB() {
  if (!db) {
    throw new Error("Database not initialized. Call connectDB() first.");
  }
  return db;
}

export async function disconnectDB() {
  if (client) {
    await client.close();
    console.log("✓ Disconnected from MongoDB");
  }
}

// User operations
export async function addUser(socketId, username) {
  const collection = getDB().collection("users");
  const result = await collection.insertOne({
    socketId,
    username,
    joinedAt: new Date(),
    status: "online",
  });
  return result.insertedId;
}

export async function removeUser(socketId) {
  const collection = getDB().collection("users");
  await collection.deleteOne({ socketId });
}

export async function getUsers() {
  const collection = getDB().collection("users");
  return await collection.find({}).toArray();
}

// Message operations
export async function saveMessage(username, message) {
  const collection = getDB().collection("messages");
  const result = await collection.insertOne({
    username,
    message,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return result.insertedId;
}

export async function getMessages(limit = 50) {
  const collection = getDB().collection("messages");
  return await collection
    .find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
}

// Private message operations
export async function savePrivateMessage(fromId, from, toId, to, message) {
  const collection = getDB().collection("private_messages");
  const result = await collection.insertOne({
    fromId,
    from,
    toId,
    to,
    message,
    read: false,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function getPrivateMessages(fromId, toId, limit = 50) {
  const collection = getDB().collection("private_messages");
  return await collection
    .find({
      $or: [
        { fromId, toId },
        { fromId: toId, toId: fromId },
      ],
    })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
}
