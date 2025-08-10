"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  text: string;
  isUser: boolean;
}

export default function EthicalAIBot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const generateResponse = async (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Handle greetings
    if (lowerMessage.includes("hi") || 
        lowerMessage.includes("hello") || 
        lowerMessage.includes("hey")) {
      return "Hello! How can I help you with ethical considerations today?";
    }

    // Handle business-related queries
    if (lowerMessage.includes("business") || 
        lowerMessage.includes("company") || 
        lowerMessage.includes("enterprise") ||
        lowerMessage.includes("startup")) {
      const businessResponses = [
        "When considering business ethics, it's important to focus on sustainable practices and fair treatment of employees.",
        "A successful business should balance profit with social responsibility. Have you considered implementing ethical sourcing?",
        "Business ethics often involves transparency in operations and fair treatment of all stakeholders.",
        "Consider implementing a code of ethics in your business to guide decision-making.",
        "Ethical business practices can actually improve long-term profitability and brand reputation."
      ];
      return businessResponses[Math.floor(Math.random() * businessResponses.length)];
    }

    // Default responses for other queries
    const defaultResponses = [
      "I understand your concern about ethics. Let's discuss this further.",
      "That's an interesting ethical question. What are your thoughts on the matter?",
      "From an ethical perspective, we should consider multiple viewpoints.",
      "Let's analyze this situation from different ethical frameworks.",
      "This raises important questions about moral responsibility and consequences."
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSend = async () => {
    if (input.trim() === "") return;
    
    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await generateResponse(userMessage);
      setMessages(prev => [...prev, { text: response, isUser: false }]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { 
        text: "I apologize, but I'm having trouble processing your request right now.", 
        isUser: false 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl w-full mx-auto mt-10">
      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="h-64 overflow-y-auto border rounded p-2 bg-gray-100 dark:bg-gray-900">
            {messages.length === 0 ? (
              <p className="text-gray-500">Start chatting with the Ethical AI Bot...</p>
            ) : (
              messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`p-2 my-1 rounded shadow ${
                    msg.isUser 
                      ? "bg-blue-100 dark:bg-blue-900 ml-auto max-w-[80%]" 
                      : "bg-white dark:bg-black max-w-[80%]"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              ))
            )}
            {isLoading && (
              <div className="p-2 my-1 rounded shadow bg-white dark:bg-black max-w-[80%]">
                <p className="text-sm">Thinking...</p>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Ask something ethical..."
              value={input}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === "Enter" && !isLoading) handleSend();
              }}
              disabled={isLoading}
            />
            <Button onClick={handleSend} disabled={isLoading}>
              {isLoading ? "Sending..." : "Send"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
