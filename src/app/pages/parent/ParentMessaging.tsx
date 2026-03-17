import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Send, User } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { ScrollArea } from "../../components/ui/scroll-area";

const mockConversations = [
  {
    id: "1",
    teacher: "Mrs. Anderson",
    subject: "Mathematics",
    lastMessage: "Emma is doing great in class!",
    time: "2:30 PM",
    unread: 0,
  },
  {
    id: "2",
    teacher: "Mr. Thompson",
    subject: "Science",
    lastMessage: "Please check the homework assignment",
    time: "Yesterday",
    unread: 1,
  },
  {
    id: "3",
    teacher: "Ms. Davis",
    subject: "English",
    lastMessage: "Thank you for your support",
    time: "Mar 15",
    unread: 0,
  },
];

const mockMessages = {
  "1": [
    {
      sender: "teacher",
      name: "Mrs. Anderson",
      message: "Good afternoon! I wanted to let you know that Emma is doing exceptionally well in mathematics.",
      time: "2:15 PM",
    },
    {
      sender: "parent",
      name: "You",
      message: "Thank you for the update! We're very proud of her progress.",
      time: "2:25 PM",
    },
    {
      sender: "teacher",
      name: "Mrs. Anderson",
      message: "Emma is doing great in class! She's particularly strong in algebra.",
      time: "2:30 PM",
    },
  ],
};

export function ParentMessaging() {
  const [selectedConversation, setSelectedConversation] = useState("1");
  const [newMessage, setNewMessage] = useState("");
  const messages = mockMessages[selectedConversation as keyof typeof mockMessages] || [];

  const handleSend = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#2A4F6E] text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/parent">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <h1 className="text-xl">Messages</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6 h-[600px]">
          {/* Conversations List */}
          <Card className="p-4 md:col-span-1">
            <h2 className="text-lg font-semibold mb-4 text-[#2A4F6E]">Conversations</h2>
            <div className="space-y-2">
              {mockConversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation === conv.id
                      ? "bg-[#2A4F6E] text-white"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedConversation(conv.id)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <User className="size-4" />
                      <span className="font-medium text-sm">{conv.teacher}</span>
                    </div>
                    {conv.unread > 0 && (
                      <span className="px-2 py-0.5 bg-[#FF9800] text-white text-xs rounded-full">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs opacity-80 mb-1">{conv.subject}</p>
                  <p className={`text-xs truncate ${selectedConversation === conv.id ? "text-white/80" : "text-gray-600"}`}>
                    {conv.lastMessage}
                  </p>
                  <span className="text-xs opacity-60">{conv.time}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Message Thread */}
          <Card className="p-6 md:col-span-2 flex flex-col">
            <div className="flex items-center gap-3 pb-4 border-b mb-4">
              <div className="p-2 bg-[#2A4F6E] rounded-full">
                <User className="size-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2A4F6E]">
                  {mockConversations.find((c) => c.id === selectedConversation)?.teacher}
                </h3>
                <p className="text-sm text-gray-600">
                  {mockConversations.find((c) => c.id === selectedConversation)?.subject}
                </p>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.sender === "parent" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        msg.sender === "parent"
                          ? "bg-[#2A4F6E] text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <p className="text-sm mb-1">{msg.message}</p>
                      <span className="text-xs opacity-70">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="flex gap-2 mt-4 pt-4 border-t">
              <Input
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                className="flex-1"
              />
              <Button onClick={handleSend} className="bg-[#4CAF50] hover:bg-[#45a049]">
                <Send className="size-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
