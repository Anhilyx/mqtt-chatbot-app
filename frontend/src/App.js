import React, { useState, useEffect } from 'react';
import io from "socket.io-client";
import './App.css';

const socket = io('https://mqtt.anhilyx.fr');

function App() {
  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    if (!username) {
      const user = prompt("Please enter your username:");
      setUsername(user);
    }

    socket.on('new_message', (data) => {
      setMessages((prevMessages) => [...prevMessages, data]);
    });

    return () => {
      socket.off('new_message');
    };
  }, [username]);

  const sendMessage = () => {
    if (messageInput.trim()) {
      socket.emit('publish_message', { username, message: messageInput });
      setMessageInput('');
    }
  };

  return (
    <div className="App">
      <h1>MQTT Chat</h1>
      <div className="chat-container">
        {messages.map((msg, index) => {
          const isCurrentUser = msg.topic.split('/')[1] === username;
          const isChatbot = msg.topic.split('/')[1] === 'chatbot';
          return (
            <div key={index} className={`message ${isCurrentUser ? 'current-user' : ''} ${isChatbot ? 'chatbot' : ''}`}>
              <div class="name"> {msg.topic.split('/')[1]} </div>
              <div class="text"> {msg.payload} </div>
            </div>
          );
        })}
      </div>
      <input
        type="text"
        value={messageInput}
        onChange={(e) => setMessageInput(e.target.value)}
        placeholder="Type a message"
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
