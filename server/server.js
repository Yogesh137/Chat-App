const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Simple file-based storage
const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [], messages: [] }));
}

// Helper functions to read/write data
const readData = () => {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Store active users
const activeUsers = new Map();

// API Routes
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  const data = readData();
  
  // Check if user already exists
  const userExists = data.users.find(u => u.username === username);
  if (userExists) {
    return res.status(400).json({ error: 'Username already exists' });
  }
  
  // Create new user (in production, hash the password!)
  const newUser = {
    id: Date.now().toString(),
    username,
    password, // WARNING: In production, use bcrypt to hash passwords!
    createdAt: new Date().toISOString()
  };
  
  data.users.push(newUser);
  writeData(data);
  
  res.json({ 
    success: true, 
    user: { id: newUser.id, username: newUser.username } 
  });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const data = readData();
  
  const user = data.users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({ 
    success: true, 
    user: { id: user.id, username: user.username } 
  });
});

app.get('/api/messages', (req, res) => {
  const data = readData();
  res.json(data.messages);
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);
  
  // User joins the chat
  socket.on('join', (user) => {
    activeUsers.set(socket.id, user);
    
    // Notify all users about the new user
    io.emit('userJoined', {
      user,
      activeUsers: Array.from(activeUsers.values())
    });
    
    console.log(`${user.username} joined the chat`);
  });
  
  // Handle new messages
  socket.on('sendMessage', (messageData) => {
    const data = readData();
    
    const message = {
      id: Date.now().toString(),
      userId: messageData.userId,
      username: messageData.username,
      text: messageData.text,
      timestamp: new Date().toISOString()
    };
    
    // Save message to database
    data.messages.push(message);
    writeData(data);
    
    // Broadcast message to all connected clients
    io.emit('newMessage', message);
  });
  
  // Handle typing indicator
  socket.on('typing', (user) => {
    socket.broadcast.emit('userTyping', user);
  });
  
  socket.on('stopTyping', (user) => {
    socket.broadcast.emit('userStoppedTyping', user);
  });
  
  // Handle disconnection
  socket.on('disconnect', () => {
    const user = activeUsers.get(socket.id);
    if (user) {
      activeUsers.delete(socket.id);
      io.emit('userLeft', {
        user,
        activeUsers: Array.from(activeUsers.values())
      });
      console.log(`${user.username} left the chat`);
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});