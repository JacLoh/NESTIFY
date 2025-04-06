"use client";
import Image from "next/image";
import { useChatbot } from "@/hooks/use-chatbot";
import ChatWindow from "./ChatWindow";

export default function Chatbot() {
  const { isOpen, toggleChat, messages, sendMessage, loading } = useChatbot();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && <ChatWindow messages={messages} onSend={sendMessage} loading={loading} />}
      <button
        className="bg-blue-600 hover:bg-blue-700 rounded-full p-4 shadow-lg"
        onClick={toggleChat}
      >
        <Image src="/bot-icon.png" alt="Chatbot" width={28} height={28} />
      </button>
    </div>
  );
}
