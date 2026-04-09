import React, { useState, useEffect, useRef } from 'react';
import './ChatRoom.css';

const API_URL = 'http://localhost:5000/api';

function ChatRoom({ user, socket, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeUsers, setActiveUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Fetch message history on mount
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch(`${API_URL}/messages`);
        const data = await response.json();
        setMessages(data);
      } catch (err) {
        console.error('Error fetching messages:', err);
      }
    };

    fetchMessages();
  }, []);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    // Listen for new messages
    socket.on('newMessage', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Listen for user joined
    socket.on('userJoined', (data) => {
      setActiveUsers(data.activeUsers);
      if (data.user.username !== user.username) {
        // Optional: show notification
      }
    });

    // Listen for user left
    socket.on('userLeft', (data) => {
      setActiveUsers(data.activeUsers);
    });

    // Listen for typing indicators
    socket.on('userTyping', (typingUser) => {
      setTypingUser(typingUser);
    });

    socket.on('userStoppedTyping', () => {
      setTypingUser(null);
    });

    return () => {
      socket.off('newMessage');
      socket.off('userJoined');
      socket.off('userLeft');
      socket.off('userTyping');
      socket.off('userStoppedTyping');
    };
  }, [socket, user]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !socket) return;

    socket.emit('sendMessage', {
      userId: user.id,
      username: user.username,
      text: newMessage.trim(),
    });

    setNewMessage('');
    socket.emit('stopTyping', user);
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);

    if (!socket) return;

    // Emit typing event
    socket.emit('typing', user);

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Stop typing after 1 second of inactivity
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stopTyping', user);
    }, 1000);
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <h3>Online Users</h3>
          <span className="user-count">{activeUsers.length}</span>
        </div>
        <div className="users-list">
          {activeUsers.map((u, index) => (
            <div key={index} className="user-item">
              <span className="status-dot"></span>
              <span className="username">
                {u.username} {u.username === user.username && '(You)'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-header">
          <div className="header-left">
            <h2>💬 Chat Room</h2>
          </div>
          <div className="header-right">
            <span className="current-user">👤 {user.username}</span>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="no-messages">
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`message ${
                  message.userId === user.id ? 'own-message' : 'other-message'
                }`}
              >
                <div className="message-header">
                  <span className="message-username">{message.username}</span>
                  <span className="message-time">{formatTime(message.timestamp)}</span>
                </div>
                <div className="message-text">{message.text}</div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {typingUser && typingUser.username !== user.username && (
          <div className="typing-indicator">
            {typingUser.username} is typing...
          </div>
        )}

        <form className="message-input-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={handleTyping}
            className="message-input"
          />
          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatRoom;