"use client";

import { useChat } from "@ai-sdk/react";
import { Send, Bot, User, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import ReactMarkdown from "react-markdown";
import { useEffect, useRef, useState } from "react";

export default function ChatbotPage() {
  const [input, setInput] = useState("");
  const chat = useChat({ api: "/api/chat" } as any) as any;
  const { messages = [], sendMessage, isLoading, regenerate } = chat;
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const currentInput = input;
    setInput("");
    try {
        await sendMessage({ text: currentInput });
    } catch (err) {
        console.error("Chat error:", err);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages]);

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <Card className="flex-1 flex flex-col shadow-sm overflow-hidden border-t-4 border-t-purple-600">
        <CardHeader className="bg-purple-50 justify-between items-center flex-row flex">
          <CardTitle className="text-purple-800 flex items-center gap-2">
            <Bot className="w-5 h-5" />
            AI Assistant
          </CardTitle>
          {messages.length > 0 && (
             <Button variant="ghost" size="icon" onClick={() => regenerate()} disabled={isLoading}>
                 <RefreshCcw className="w-4 h-4 text-purple-600" />
             </Button>
          )}
        </CardHeader>
        
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 my-10 space-y-3">
                <Bot className="w-12 h-12 mx-auto text-purple-200" />
                <p>Halo! Saya adalah asisten NINEVENTORY.</p>
                <p className="text-sm">Tanyakan tentang stok barang, atau riwayat pinjaman Anda.</p>
              </div>
            ) : (
              messages.map((m: any) => (
                <div
                  key={m.id}
                  className={`flex gap-3 max-w-[85%] ${
                    m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      m.role === "user" ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    {m.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm ${
                      m.role === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-gray-100 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    <div className={m.role === "assistant" ? "prose prose-sm max-w-none dark:prose-invert" : ""}>
                      {m.parts?.map((part: any, i: number) => 
                        part.type === "text" ? (
                          <ReactMarkdown key={i}>{part.text}</ReactMarkdown>
                        ) : null
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex gap-3 mr-auto max-w-[85%]">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-gray-100 text-gray-800 rounded-bl-none flex gap-1 items-center">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="p-4 bg-white border-t">
          <form
            onSubmit={handleSubmit}
            className="flex w-full items-center space-x-2"
          >
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Tanyakan sesuatu..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
