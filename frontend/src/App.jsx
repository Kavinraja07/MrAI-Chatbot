import { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "ai",
      text: "👋 Hello Kavin! I'm Mr.AI."
    }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [chat, loading]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setChat((prev) => [
      ...prev,
      { sender: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        message: userMessage
      });

      setChat((prev) => [
        ...prev,
        { sender: "ai", text: res.data.ai }
      ]);
      setLoading(false);

    } catch {
      setLoading(false);
      setChat((prev) => [
        ...prev,
        { sender: "ai", text: "❌ Cannot connect to backend." }
      ]);
    }
  };

  return (
    <div className="app">

      <Sidebar />

      <div className="main">

        <div className="messages">

          {chat.map((msg, i) => (
            <div
              key={i}
              className={msg.sender === "user" ? "user" : "ai"}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
  <div className="ai">
    🤖 Mr.AI is thinking...
  </div>
)}
<div ref={bottomRef}></div>

        </div>

        <div className="inputBox">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Type a message..."
          />

          <button onClick={sendMessage}>
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;