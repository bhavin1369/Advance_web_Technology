import io from 'socket.io-client';

let socket = null;

export const connectSocket = (token) => {
  socket = io('http://localhost:5000', {
    auth: {
      token: token
    }
  });

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  return socket;
};

export const getSocket = () => socket;

export const joinTaskRoom = (taskId) => {
  if (socket) {
    socket.emit('join-task', taskId);
  }
};

export const onCommentCreated = (callback) => {
  if (socket) {
    socket.on('comment:created', callback);
  }
};

export const onCommentUpdated = (callback) => {
  if (socket) {
    socket.on('comment:updated', callback);
  }
};

export const onCommentDeleted = (callback) => {
  if (socket) {
    socket.on('comment:deleted', callback);
  }
};

export const onTaskUpdated = (callback) => {
  if (socket) {
    socket.on('task:updated', callback);
  }
};

export const onTaskCreated = (callback) => {
  if (socket) {
    socket.on('task:created', callback);
  }
};

export const emitCommentCreated = (data) => {
  if (socket) {
    socket.emit('comment:created', data);
  }
};

export const emitCommentUpdated = (data) => {
  if (socket) {
    socket.emit('comment:updated', data);
  }
};

export const emitCommentDeleted = (data) => {
  if (socket) {
    socket.emit('comment:deleted', data);
  }
};

export const emitTaskUpdated = (data) => {
  if (socket) {
    socket.emit('task:updated', data);
  }
};

export const emitTaskCreated = (data) => {
  if (socket) {
    socket.emit('task:created', data);
  }
};
