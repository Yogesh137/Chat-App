# 💬 Real-Time Chat Application

A full-stack real-time chat application built with React, Node.js, Express, and Socket.io. Features user authentication, live messaging, message history, and online user tracking.

![Chat App](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![Socket.io](https://img.shields.io/badge/Socket.io-Real--time-black?logo=socket.io)

## ✨ Features

- **User Authentication**: Register and login functionality
- **Real-time Messaging**: Instant message delivery using WebSocket
- **Message History**: Persistent storage of all chat messages
- **Online Users**: Live list of currently connected users
- **Typing Indicators**: See when other users are typing
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations

## 🛠️ Tech Stack

### Frontend
- React 18.2
- Socket.io Client
- CSS3 with animations

### Backend
- Node.js
- Express.js
- Socket.io
- File-based JSON storage (easily upgradeable to MongoDB)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (Node Package Manager)

## 🚀 Installation & Setup

### 1. Clone or Download the Project

```bash
cd chat-app
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

## 🎮 Running the Application

You need to run both the server and client in separate terminal windows.

### Terminal 1: Start the Backend Server

```bash
cd server
npm start
```

The server will start on `http://localhost:5000`

### Terminal 2: Start the Frontend Client

```bash
cd client
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

## 📖 How to Use

1. **Register**: Create a new account with a username and password
2. **Login**: Sign in with your credentials
3. **Chat**: Start sending messages in real-time
4. **See Online Users**: View all currently active users in the sidebar
5. **Logout**: Click the logout button when you're done

## 🏗️ Project Structure

```
chat-app/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js       # Login/Register component
│   │   │   ├── Login.css
│   │   │   ├── ChatRoom.js    # Main chat interface
│   │   │   └── ChatRoom.css
│   │   ├── App.js             # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── server/                 # Node.js backend
    ├── server.js           # Main server file
    ├── data.json           # Message & user storage (auto-created)
    └── package.json
```

## 🔧 Key Components Explained

### Backend (server.js)

- **Express Server**: Handles HTTP requests for authentication
- **Socket.io**: Manages WebSocket connections for real-time communication
- **File Storage**: Stores users and messages in `data.json`

**Main Endpoints:**
- `POST /api/register` - Create new user account
- `POST /api/login` - Authenticate user
- `GET /api/messages` - Fetch message history

**Socket Events:**
- `join` - User connects to chat
- `sendMessage` - New message sent
- `typing` - User is typing
- `disconnect` - User leaves chat

### Frontend Components

**App.js**
- Manages authentication state
- Initializes Socket.io connection
- Routes between Login and ChatRoom

**Login.js**
- Handles user registration and login
- Form validation and error handling

**ChatRoom.js**
- Displays messages and online users
- Handles message sending and receiving
- Shows typing indicators
- Auto-scrolls to new messages

## 🎨 Customization Ideas

### Easy Modifications:
1. **Change Colors**: Edit the gradient colors in CSS files
2. **Add Emojis**: Integrate an emoji picker library
3. **Username Colors**: Assign random colors to usernames

### Advanced Features to Add:
1. **Private Messages**: Direct messaging between users
2. **Chat Rooms**: Multiple channels/rooms
3. **File Sharing**: Upload and share images/files
4. **Message Reactions**: React to messages with emojis
5. **User Profiles**: Add avatars and status messages
6. **Database Integration**: Replace file storage with MongoDB
7. **Password Hashing**: Use bcrypt for secure passwords
8. **Message Timestamps**: Group messages by date

## 🔐 Security Notes

**⚠️ Important**: This is a learning project and includes simplified security:

- Passwords are stored in plain text (use bcrypt in production!)
- No input sanitization (add validation in production)
- No rate limiting (implement in production)
- CORS is wide open (restrict in production)

### For Production Use:
1. Hash passwords with bcrypt
2. Add input validation and sanitization
3. Implement JWT tokens for authentication
4. Use HTTPS/WSS protocols
5. Add rate limiting
6. Use environment variables for configuration
7. Switch to a proper database (MongoDB, PostgreSQL)

## 📚 Learning Resources

- [Socket.io Documentation](https://socket.io/docs/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [WebSocket Basics](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)

## 🐛 Troubleshooting

**Server won't start:**
- Make sure port 5000 is not in use
- Check that all dependencies are installed

**Client can't connect:**
- Verify the server is running on port 5000
- Check the `SOCKET_URL` in `App.js` matches your server

**Messages not appearing:**
- Check browser console for errors
- Ensure WebSocket connection is established
- Verify server is receiving messages

## 🚀 Deployment Tips

### Deploy Backend (e.g., Render, Railway):
1. Create a new web service
2. Connect your GitHub repository
3. Set build command: `cd server && npm install`
4. Set start command: `cd server && npm start`

### Deploy Frontend (e.g., Netlify, Vercel):
1. Build the React app: `npm run build`
2. Deploy the `build` folder
3. Update `SOCKET_URL` in `App.js` to your deployed backend URL

## 📝 Resume Tips

When adding this to your resume, highlight:

✅ "Built a full-stack real-time chat application with React and Node.js"
✅ "Implemented WebSocket connections using Socket.io for instant messaging"
✅ "Designed RESTful API endpoints for user authentication and data retrieval"
✅ "Created responsive UI with modern CSS animations and gradients"
✅ "Managed application state and real-time data synchronization"

## 📄 License

This project is open source and available for learning purposes.

## 🤝 Contributing

Feel free to fork this project and add your own features! Some ideas:
- Add dark mode
- Implement message search
- Add notification sounds
- Create user settings panel

---

**Happy Coding! 🎉**
