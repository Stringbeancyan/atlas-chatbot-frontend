"use client";
import ChatBox from "@/components/ChatBox";

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen">
      <h2 className="p-4 text-xl font-bold border-b">Atlas Chat</h2>
      <ChatBox />
    </div>
  );
}
