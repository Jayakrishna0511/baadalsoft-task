import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [senderName, setSenderName] = useState("");

  const fetchMessages = async () => {
    const res = await fetch("http://localhost:5000/messages/User1/User2");
    const data = await res.json();
    setMessages(data);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const sendMessage = async () => {
    if (!text.trim() || !senderName.trim()) return;

    await fetch("http://localhost:5000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        MessageID: Date.now().toString(),
        SenderName: "User1",
        MessageText: text
      })
    });

    setText("");
    fetchMessages();
    
  };

  return (
    <div className="chat-container">
      <h2>Chat Between Users</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Your Name"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

      <div className="message-box">
        {messages.map((msg) => (
          <div
            key={msg.MessageID}
            className={`message ${msg.SenderName === senderName ? 'sent' : 'received'}`}
          >
            <b>{msg.SenderName}</b>: {msg.MessageText}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
