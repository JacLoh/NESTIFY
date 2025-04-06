"use client";
import { useState } from "react";
import { ChatMessage } from "@/hooks/use-chatbot";

interface Props {
  messages: ChatMessage[];
  onSend: (message: string) => void;
  loading: boolean;
}

export default function ChatWindow({ messages, onSend, loading }: Props) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="w-80 bg-white rounded-xl shadow-lg mb-2 overflow-hidden">
      <div className="p-3 h-60 overflow-y-auto space-y-2 text-sm">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-md ${
              msg.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-gray-100 text-left"
            }`}
          >
            {msg.content}
          </div>
        ))}
        {loading && <div className="text-xs text-gray-500">Typing...</div>}
      </div>
      <div className="flex border-t">
        <input
          type="text"
          className="flex-1 px-3 py-2 text-sm outline-none"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} className="px-4 text-sm bg-blue-600 text-white">
          Send
        </button>
      </div>
    </div>
  );
}
