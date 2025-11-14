import { useState, useEffect } from "react";
import { MessageForm } from "./components/MessageForm";
import { MessageFeed } from "./components/MessageFeed";
import { Heart } from "lucide-react";
import { Toaster } from "./components/ui/sonner";

export interface Message {
  id: string;
  content: string;
  timestamp: number;
  emoji?: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);

  // Load messages from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("vent-messages");
    if (stored) {
      try {
        setMessages(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load messages");
      }
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("vent-messages", JSON.stringify(messages));
  }, [messages]);

  const addMessage = (content: string, emoji?: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      timestamp: Date.now(),
      emoji,
    };
    setMessages([newMessage, ...messages]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="bg-white/60 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <Heart className="w-8 h-8 text-purple-400 fill-purple-200" />
            <h1 className="text-purple-900">Safe Venting Space</h1>
            <Heart className="w-8 h-8 text-purple-400 fill-purple-200" />
          </div>
          <p className="text-center text-purple-600 mt-2">
            A safe, anonymous space to share your thoughts and feelings
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Submission Form */}
        <MessageForm onSubmit={addMessage} />

        {/* Messages Feed */}
        <MessageFeed messages={messages} />
      </main>

      {/* Footer */}
      <footer className="bg-white/40 backdrop-blur-sm border-t border-purple-100 mt-16 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-purple-600">
          <p>You are not alone. Your feelings are valid. 💜</p>
        </div>
      </footer>
    </div>
  );
}
