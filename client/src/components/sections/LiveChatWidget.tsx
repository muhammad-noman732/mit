import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2, 
  Maximize2, 
  User, 
  Bot,
  Phone,
  Mail
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "quick-reply" | "contact";
}

const quickReplies = [
  "I need a mobile app",
  "What's your pricing?",
  "Tell me about AI features",
  "Schedule a consultation"
];

const botResponses: Record<string, string> = {
  "hello": "Hi there! 👋 I'm here to help you with your mobile app development needs. How can I assist you today?",
  "pricing": "Our pricing varies based on project complexity. Basic apps start at $15,000, while advanced AI-powered apps range from $25,000-$50,000. Would you like to schedule a consultation for a detailed quote?",
  "ai": "We specialize in AI-powered mobile apps including machine learning, chatbots, computer vision, and predictive analytics. What specific AI features are you interested in?",
  "consultation": "I'd be happy to schedule a consultation! Please provide your name, email, and preferred time, or you can call us directly at (555) 123-4567.",
  "mobile app": "Great! We develop cross-platform mobile apps using Flutter and React Native. What type of app do you have in mind? E-commerce, healthcare, fintech, or something else?",
  "default": "Thank you for your message! Our team will get back to you shortly. For immediate assistance, please call (555) 123-4567 or email hello@mitprogrammer.com."
};

export function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI assistant. How can I help you with your mobile app development project today?",
      sender: "bot",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes("hello") || message.includes("hi")) return botResponses.hello;
    if (message.includes("price") || message.includes("cost")) return botResponses.pricing;
    if (message.includes("ai") || message.includes("artificial intelligence")) return botResponses.ai;
    if (message.includes("consultation") || message.includes("meeting")) return botResponses.consultation;
    if (message.includes("app") || message.includes("mobile")) return botResponses["mobile app"];
    
    return botResponses.default;
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text),
        sender: "bot",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputMessage);
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-accent-orange hover:bg-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        >
          <MessageCircle size={24} className="text-white" />
        </Button>
        <div className="absolute -top-2 -left-2">
          <div className="w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
          <div className="absolute top-0 left-0 w-4 h-4 bg-green-500 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-80 shadow-2xl transition-all duration-300 ${isMinimized ? 'h-16' : 'h-96'}`}>
        {/* Header */}
        <CardHeader className="p-4 bg-accent-orange text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">MIT Programmer</h3>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-xs opacity-90">Online</span>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-8 h-8 p-0 hover:bg-white hover:bg-opacity-20"
              >
                {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 p-0 hover:bg-white hover:bg-opacity-20"
              >
                <X size={14} />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <>
            {/* Messages */}
            <CardContent className="p-0 h-64 overflow-y-auto bg-gray-50 dark:bg-gray-900">
              <div className="p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse" : ""}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        message.sender === "user" 
                          ? "bg-accent-orange text-white" 
                          : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                      }`}>
                        {message.sender === "user" ? <User size={12} /> : <Bot size={12} />}
                      </div>
                      <div className={`p-3 rounded-lg ${
                        message.sender === "user"
                          ? "bg-accent-orange text-white"
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm"
                      }`}>
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 opacity-70 ${
                          message.sender === "user" ? "text-orange-100" : "text-gray-500"
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <Bot size={12} className="text-gray-600 dark:text-gray-300" />
                      </div>
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </CardContent>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs"
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button type="submit" disabled={!inputMessage.trim()} size="sm">
                  <Send size={16} />
                </Button>
              </form>
              
              {/* Contact Options */}
              <div className="flex justify-center gap-4 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                <a href="tel:+15551234567" className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 hover:text-accent-orange">
                  <Phone size={12} />
                  Call Us
                </a>
                <a href="mailto:hello@mitprogrammer.com" className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 hover:text-accent-orange">
                  <Mail size={12} />
                  Email
                </a>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}