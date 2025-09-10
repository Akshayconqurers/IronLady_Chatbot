import { useState } from "react";
import MessageList from "./MessageList";
import InputArea from "./InputArea";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    setMessages((prev) => [...prev, { sender: "you", text: input }]);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Sorry, something went wrong." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="chat-container">
      <h2 className="chat-header">Iron Lady Chatbot 🤖 </h2> 
      <MessageList messages={messages} />
      <InputArea input={input} setInput={setInput} sendMessage={sendMessage} />
    </div>
  );
}

export default App;
