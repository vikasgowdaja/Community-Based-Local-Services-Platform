"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Send, Paperclip, Phone, Video, MoreVertical, CheckCircle } from "lucide-react"
import Link from "next/link"

interface ChatPageProps {
  params: {
    bookingId: string
  }
}

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: Date
  type: "text" | "image" | "file"
  status: "sent" | "delivered" | "read"
}

export default function ChatPage({ params }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const currentUserId = "customer-1" // Mock current user ID

  // Mock booking and participant data
  const booking = {
    id: params.bookingId,
    service: "Kitchen Sink Repair",
    date: "Jan 15, 2024",
    time: "10:00 AM",
    status: "confirmed",
    customer: {
      id: "customer-1",
      name: "John Doe",
      avatar: "/placeholder.svg",
    },
    provider: {
      id: "provider-1",
      name: "Mike Johnson",
      businessName: "Mike's Plumbing",
      avatar: "/placeholder.svg",
      online: true,
    },
  }

  const otherParticipant = currentUserId === booking.customer.id ? booking.provider : booking.customer

  // Mock initial messages
  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: "1",
        senderId: "provider-1",
        content:
          "Hi John! I received your booking request for kitchen sink repair. I'll be there on Jan 15th at 10 AM as scheduled.",
        timestamp: new Date(Date.now() - 3600000),
        type: "text",
        status: "read",
      },
      {
        id: "2",
        senderId: "customer-1",
        content: "Great! Just to confirm, the sink is leaking from the base and there's some water damage around it.",
        timestamp: new Date(Date.now() - 3000000),
        type: "text",
        status: "read",
      },
      {
        id: "3",
        senderId: "provider-1",
        content:
          "Thanks for the details. I'll bring the necessary parts and tools. Do you have access to the water shut-off valve?",
        timestamp: new Date(Date.now() - 2400000),
        type: "text",
        status: "read",
      },
      {
        id: "4",
        senderId: "customer-1",
        content: "Yes, it's under the sink. I can show you when you arrive. Should I prepare anything else?",
        timestamp: new Date(Date.now() - 1800000),
        type: "text",
        status: "read",
      },
      {
        id: "5",
        senderId: "provider-1",
        content:
          "Just clear the area under the sink so I can work comfortably. I'll call you when I'm on my way. See you tomorrow!",
        timestamp: new Date(Date.now() - 1200000),
        type: "text",
        status: "read",
      },
    ]
    setMessages(initialMessages)
  }, [])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Simulate typing indicator
  useEffect(() => {
    if (isTyping) {
      const timer = setTimeout(() => setIsTyping(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [isTyping])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUserId,
      content: newMessage.trim(),
      timestamp: new Date(),
      type: "text",
      status: "sent",
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Simulate message delivery and read status
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, status: "delivered" } : msg)))
    }, 1000)

    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, status: "read" } : msg)))
    }, 2000)

    // Simulate typing indicator from other user
    setTimeout(() => {
      setIsTyping(true)
    }, 2500)

    // Simulate response from other user
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: otherParticipant.id,
        content: "Got it! Thanks for the update.",
        timestamp: new Date(),
        type: "text",
        status: "sent",
      }
      setMessages((prev) => [...prev, response])
      setIsTyping(false)
    }, 5000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Today"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    }
  }

  const getMessageStatusIcon = (status: Message["status"]) => {
    switch (status) {
      case "sent":
        return <CheckCircle className="h-3 w-3 text-muted-foreground" />
      case "delivered":
        return <CheckCircle className="h-3 w-3 text-muted-foreground" />
      case "read":
        return <CheckCircle className="h-3 w-3 text-primary" />
      default:
        return null
    }
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <Avatar className="h-10 w-10">
              <AvatarImage src={otherParticipant.avatar || "/placeholder.svg"} />
              <AvatarFallback>
                {otherParticipant.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-semibold">
                {"businessName" in otherParticipant ? otherParticipant.businessName : otherParticipant.name}
              </h2>
              <div className="flex items-center space-x-2">
                {"online" in otherParticipant && otherParticipant.online && (
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                )}
                <span className="text-sm text-muted-foreground">
                  {"online" in otherParticipant && otherParticipant.online ? "Online" : "Last seen recently"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Booking Info */}
      <div className="border-b bg-muted/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div>
              <h3 className="font-medium">{booking.service}</h3>
              <p className="text-sm text-muted-foreground">
                {booking.date} at {booking.time}
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            {booking.status}
          </Badge>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => {
          const isCurrentUser = message.senderId === currentUserId
          const showDate = index === 0 || formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp)

          return (
            <div key={message.id}>
              {showDate && (
                <div className="text-center my-4">
                  <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    {formatDate(message.timestamp)}
                  </span>
                </div>
              )}
              <div className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-end space-x-2 max-w-[70%] ${isCurrentUser ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  {!isCurrentUser && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={otherParticipant.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {otherParticipant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`rounded-lg px-3 py-2 ${
                      isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <div
                      className={`flex items-center justify-end space-x-1 mt-1 ${
                        isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      <span className="text-xs">{formatTime(message.timestamp)}</span>
                      {isCurrentUser && getMessageStatusIcon(message.status)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-end space-x-2 max-w-[70%]">
              <Avatar className="h-8 w-8">
                <AvatarImage src={otherParticipant.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">
                  {otherParticipant.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="bg-muted rounded-lg px-3 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t bg-card p-4">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <Button type="button" variant="ghost" size="sm">
            <Paperclip className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="border-0 bg-muted focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          <Button type="submit" size="sm" disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
