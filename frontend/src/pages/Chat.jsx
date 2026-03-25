import { useState } from "react";
import axios from "axios";
import "../styles/pages.css";

function Chat() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // ✅ Send message
  const handleSend = async () => {
    if (input.trim() === "") return;

    const userMsg = {
      sender: "User",
      content: input
    };

    // 1️⃣ Show user message instantly
    setMessages(prev => [...prev, userMsg]);

    try {
      // 2️⃣ Call backend
      const res = await axios.post("http://localhost:8080/api/send", {
        sender: "User",
        content: input
      });

      console.log("API RESPONSE:", res.data); // 🔍 DEBUG

      // 3️⃣ Show bot reply instantly
      const botMsg = {
        sender: "Bot",
        content: res.data.reply
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      console.error("ERROR:", err);
    }

    // 4️⃣ Clear input
    setInput("");
  };

  return (
    <div className="page-container">

      <h1>Anonymous Chat 💬</h1>
      <p>⚠️ This chatbot provides support but is not a replacement for professional help.</p>

      <div className="chat-box">

        {/* Messages */}
        <div className="messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={msg.sender === "User" ? "my-msg" : "other-msg"}
            >
              <p>{msg.content}</p>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="input-area">

          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={handleSend}>Send</button>

        </div>

      </div>

    </div>
  );
}

export default Chat;