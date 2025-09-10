// src/InputArea.jsx
import "./App.css";

function InputArea({ input, setInput, sendMessage }) {
  return (
    <div className="input-area">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default InputArea;
