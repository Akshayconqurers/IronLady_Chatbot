// src/MessageList.jsx
import "./App.css";

function MessageList({ messages }) {
  return (
    <div className="chat-box">
      {messages.map((msg, idx) => (
        <div key={idx} className={`message ${msg.sender}`}>
          <b>{msg.sender === "you" ? "You" : "Bot"}:</b> {msg.text}
        </div>
      ))}
    </div>
  );
}

export default MessageList;
