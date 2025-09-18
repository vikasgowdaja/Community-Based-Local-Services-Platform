export interface ChatMessage {
  id: string
  bookingId: string
  senderId: string
  receiverId: string
  content: string
  type: "text" | "image" | "file"
  timestamp: Date
  status: "sent" | "delivered" | "read"
  fileUrl?: string
}

export interface ChatParticipant {
  id: string
  name: string
  businessName?: string
  avatar: string
  online: boolean
  lastSeen?: Date
}

export interface ChatConversation {
  id: string
  bookingId: string
  participants: ChatParticipant[]
  lastMessage?: ChatMessage
  unreadCount: number
  createdAt: Date
  updatedAt: Date
}

// Mock chat service
export const chatService = {
  async getConversations(userId: string): Promise<ChatConversation[]> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock conversations data
    return [
      {
        id: "conv-1",
        bookingId: "booking-1",
        participants: [
          {
            id: "customer-1",
            name: "John Doe",
            avatar: "/placeholder.svg",
            online: true,
          },
          {
            id: "provider-1",
            name: "Mike Johnson",
            businessName: "Mike's Plumbing",
            avatar: "/placeholder.svg",
            online: true,
          },
        ],
        lastMessage: {
          id: "msg-1",
          bookingId: "booking-1",
          senderId: "provider-1",
          receiverId: "customer-1",
          content: "I'll be there at 10 AM as scheduled.",
          type: "text",
          timestamp: new Date(Date.now() - 1200000),
          status: "read",
        },
        unreadCount: 0,
        createdAt: new Date(Date.now() - 86400000),
        updatedAt: new Date(Date.now() - 1200000),
      },
    ]
  },

  async getMessages(bookingId: string): Promise<ChatMessage[]> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Mock messages data
    return [
      {
        id: "msg-1",
        bookingId,
        senderId: "provider-1",
        receiverId: "customer-1",
        content: "Hi! I received your booking request.",
        type: "text",
        timestamp: new Date(Date.now() - 3600000),
        status: "read",
      },
      {
        id: "msg-2",
        bookingId,
        senderId: "customer-1",
        receiverId: "provider-1",
        content: "Great! Looking forward to working with you.",
        type: "text",
        timestamp: new Date(Date.now() - 3000000),
        status: "read",
      },
    ]
  },

  async sendMessage(message: Omit<ChatMessage, "id" | "timestamp" | "status">): Promise<ChatMessage> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newMessage: ChatMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
      status: "sent",
    }

    return newMessage
  },

  async markAsRead(messageIds: string[]): Promise<void> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 200))
  },

  async uploadFile(file: File): Promise<string> {
    // Simulate file upload
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Return mock file URL
    return `https://example.com/files/${file.name}`
  },

  // Real-time connection simulation
  onNewMessage(callback: (message: ChatMessage) => void) {
    // In a real app, this would establish WebSocket connection
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        // 5% chance every second
        const mockMessage: ChatMessage = {
          id: Date.now().toString(),
          bookingId: "booking-1",
          senderId: "provider-1",
          receiverId: "customer-1",
          content: "This is a simulated real-time message",
          type: "text",
          timestamp: new Date(),
          status: "sent",
        }
        callback(mockMessage)
      }
    }, 1000)

    return () => clearInterval(interval)
  },

  onTyping(callback: (userId: string, isTyping: boolean) => void) {
    // Simulate typing indicators
    const interval = setInterval(() => {
      if (Math.random() > 0.98) {
        // 2% chance
        callback("provider-1", true)
        setTimeout(() => callback("provider-1", false), 3000)
      }
    }, 1000)

    return () => clearInterval(interval)
  },

  onUserStatusChange(callback: (userId: string, online: boolean) => void) {
    // Simulate user status changes
    const interval = setInterval(() => {
      if (Math.random() > 0.99) {
        // 1% chance
        callback("provider-1", Math.random() > 0.5)
      }
    }, 5000)

    return () => clearInterval(interval)
  },
}
