"use client";
import { useState } from "react";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function ChatBox() {
  const [messages, setMessages] = useState<{sender: string, content: string}[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", content: input };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post(`${API_URL}/chats/message`, { message: input });
      setMessages(prev => [...prev, { sender: "ai", content: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "ai", content: "⚠️ Error connecting to AI" }]);
    }

    setInput("");
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.sender === "user" ? "text-right" : "text-left"}`}>
            <span className="px-3 py-2 rounded bg-gray-200">{m.content}</span>
          </div>
        ))}
      </div>
      <div className="flex p-2 border-t">
        <input
          className="flex-1 border px-2 py-1"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage} className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
          Send
        </button>
      </div>
    </div>
  );
}
