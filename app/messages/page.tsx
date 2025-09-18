"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MessageCircle } from "lucide-react"
import Link from "next/link"

interface Conversation {
  id: string
  bookingId: string
  participant: {
    name: string
    businessName?: string
    avatar: string
    online: boolean
  }
  lastMessage: {
    content: string
    timestamp: Date
    senderId: string
    read: boolean
  }
  service: string
  unreadCount: number
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const currentUserId = "customer-1" // Mock current user ID

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: "1",
      bookingId: "booking-1",
      participant: {
        name: "Mike Johnson",
        businessName: "Mike's Plumbing",
        avatar: "/placeholder.svg",
        online: true,
      },
      lastMessage: {
        content: "Just clear the area under the sink so I can work comfortably. I'll call you when I'm on my way.",
        timestamp: new Date(Date.now() - 1200000),
        senderId: "provider-1",
        read: true,
      },
      service: "Kitchen Sink Repair",
      unreadCount: 0,
    },
    {
      id: "2",
      bookingId: "booking-2",
      participant: {
        name: "Sarah Davis",
        businessName: "Sarah's Tutoring",
        avatar: "/placeholder.svg",
        online: false,
      },
      lastMessage: {
        content: "I have some practice problems ready for tomorrow's session. Looking forward to working with you!",
        timestamp: new Date(Date.now() - 3600000),
        senderId: "provider-2",
        read: false,
      },
      service: "Math Tutoring",
      unreadCount: 2,
    },
    {
      id: "3",
      bookingId: "booking-3",
      participant: {
        name: "Clean & Shine Team",
        businessName: "Clean & Shine",
        avatar: "/placeholder.svg",
        online: true,
      },
      lastMessage: {
        content: "We'll arrive between 2-3 PM as scheduled. Please ensure someone is available to let us in.",
        timestamp: new Date(Date.now() - 7200000),
        senderId: "provider-3",
        read: true,
      },
      service: "House Cleaning",
      unreadCount: 0,
    },
    {
      id: "4",
      bookingId: "booking-4",
      participant: {
        name: "Tom Wilson",
        businessName: "Wilson Electric",
        avatar: "/placeholder.svg",
        online: false,
      },
      lastMessage: {
        content: "Thanks for the booking! I'll need to check the electrical panel first. Is it easily accessible?",
        timestamp: new Date(Date.now() - 86400000),
        senderId: "provider-4",
        read: false,
      },
      service: "Electrical Repair",
      unreadCount: 1,
    },
  ]

  const filteredConversations = conversations.filter(
    (conversation) =>
      conversation.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conversation.participant.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conversation.service.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const formatTime = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60)
      return `${diffInMinutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  const truncateMessage = (message: string, maxLength = 60) => {
    return message.length > maxLength ? message.substring(0, maxLength) + "..." : message
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">LC</span>
              </div>
              <span className="text-xl font-bold text-foreground">LocalConnect</span>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Messages</h1>
            <p className="text-muted-foreground">Chat with your service providers</p>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Conversations List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Conversations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredConversations.length > 0 ? (
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => (
                    <Link key={conversation.id} href={`/chat/${conversation.bookingId}`} className="block">
                      <div className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.participant.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {conversation.participant.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.participant.online && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-medium truncate">
                              {conversation.participant.businessName || conversation.participant.name}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-muted-foreground">
                                {formatTime(conversation.lastMessage.timestamp)}
                              </span>
                              {conversation.unreadCount > 0 && (
                                <Badge
                                  variant="default"
                                  className="h-5 w-5 p-0 flex items-center justify-center text-xs"
                                >
                                  {conversation.unreadCount}
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <p
                              className={`text-sm truncate ${
                                conversation.lastMessage.read ? "text-muted-foreground" : "text-foreground font-medium"
                              }`}
                            >
                              {conversation.lastMessage.senderId === currentUserId && "You: "}
                              {truncateMessage(conversation.lastMessage.content)}
                            </p>
                          </div>

                          <div className="flex items-center mt-1">
                            <Badge variant="outline" className="text-xs">
                              {conversation.service}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  {searchQuery ? (
                    <>
                      <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No conversations found</h3>
                      <p className="text-muted-foreground">Try adjusting your search terms</p>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No messages yet</h3>
                      <p className="text-muted-foreground mb-4">Start a conversation by booking a service</p>
                      <Button asChild>
                        <Link href="/services">Find Services</Link>
                      </Button>
                    </>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
