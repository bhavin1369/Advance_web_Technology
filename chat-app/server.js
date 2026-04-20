import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import {
  connectDB,
  disconnectDB,
  addUser,
  removeUser,
  getUsers,
  saveMessage,
  savePrivateMessage,
} from "./db.js";

const app = express();
const http = createServer(app);
const io = new Server(http);

app.use(express.static("public"));

// Connect to MongoDB on startup
await connectDB();

async function broadcastUsers() {
  const usersList = await getUsers();
  const list = usersList.map((user) => ({
    id: user.socketId,
    name: user.username,
  }));
  io.emit("users list", list);
}

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("join", async (username) => {
    socket.username = username;
    await addUser(socket.id, username);
    const usersList = await getUsers();
    const list = usersList.map((user) => ({
      id: user.socketId,
      name: user.username,
    }));
    socket.emit("users list", list);
    socket.broadcast.emit("user joined", username);
    broadcastUsers();
  });

  socket.on("chat message", async (msg) => {
    if (socket.username) {
      await saveMessage(socket.username, msg);
      io.emit("chat message", {
        username: socket.username,
        message: msg,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    }
  });

  socket.on("private message", async ({ to, message }) => {
    if (!socket.username) {
      return;
    }

    const usersList = await getUsers();
    const toUser = usersList.find((u) => u.socketId === to);

    if (!toUser) {
      return;
    }

    const payload = {
      fromId: socket.id,
      from: socket.username,
      toId: to,
      to: toUser.username,
      message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    await savePrivateMessage(
      socket.id,
      socket.username,
      to,
      toUser.username,
      message,
    );
    io.to(to).emit("private message", payload);
    socket.emit("private message", payload);
  });

  socket.on("disconnect", async () => {
    if (socket.username) {
      socket.broadcast.emit("user left", socket.username);
    }
    await removeUser(socket.id);
    broadcastUsers();
    console.log("User disconnected");
  });
});

http.listen(3000, () => {
  console.log("Server running → http://localhost:3000");
});

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\nShutting down...");
  await disconnectDB();
  process.exit(0);
});
