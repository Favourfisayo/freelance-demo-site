"use client";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { BistroCookLogo } from "@/components/BistroCookLogo";
interface Message {
    role: "user" | "assistant";
    content: string;
}
export function ChatBotWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hi! How can I help you today?" },
    ]);    
    const [input, setInput] = useState("");
    async function handleSend(e: React.FormEvent) {
        e.preventDefault()
        if(!input.trim()) return;

        const updatedMessages = [...messages, {role: "user" as const, content: input}]
        setMessages(updatedMessages)

        setMessages((prev) => [...prev, {role: "assistant", content: ""}])

        setInput("")

        const res =  await fetch("/api/chat", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({message: input})
        })

        const reader = res.body?.getReader()
        const decoder =  new TextDecoder()
        let botReply = ""

        while(true) {
            const {done, value} = await reader!.read()
            if(done) break;
            botReply += decoder.decode(value)

            setMessages((prev) => {
                const last = prev[prev.length - 1]
                const others = prev.slice(0, -1)
                return [...others, {...last, content: botReply}]
            })
        }
    }
    return (
        <div>
        {isOpen && (
          <div
            id="chatbox"
            className="fixed bottom-20 right-5 w-80 bg-white max-h-96 shadow-2xl rounded-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#1c9cf0] text-white p-3 rounded-t-2xl">
              <div className="flex items-center gap-2">
                <BistroCookLogo />
                <span className="font-semibold">Chat assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1">
                <X />
              </button>
            </div>
  
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg max-w-[80%] ${
                    msg.role === "user"
                      ? "bg-[#1c9cf0] text-white self-end ml-auto"
                      : "bg-gray-200 text-black self-start mr-auto"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
            </div>
  
            {/* Input */}
            <form onSubmit={handleSend} className="flex border-t">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 p-2 text-sm outline-none text-black"
              />
              <button
                type="submit"
                className="p-2 bg-[#1c9cf0] text-white hover:bg-[#1789d3]"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        )}
  
        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed bottom-5 right-5 flex items-center gap-2 rounded-full bg-[#1c9cf0] hover:bg-[#1789d3] text-white shadow-lg px-4 py-3"
          aria-expanded={isOpen}
          aria-controls="chatbox"
        >
          <MessageCircle />
          Chat
        </button>
      </div>
    )
}