export interface User {
  id: string
  email: string
  name: string
  phone?: string
  avatar?: string
  location: {
    address: string
    latitude: number
    longitude: number
  }
  createdAt: Date
  updatedAt: Date
}

export interface ServiceProvider extends User {
  businessName: string
  description: string
  categories: ServiceCategory[]
  pricing: {
    hourlyRate?: number
    fixedPrices?: { service: string; price: number }[]
  }
  availability: {
    days: string[]
    hours: { start: string; end: string }
  }
  rating: number
  reviewCount: number
  verified: boolean
  documents: {
    license?: string
    insurance?: string
    backgroundCheck?: string
  }
}

export interface ServiceCategory {
  id: string
  name: string
  description: string
  icon: string
  subcategories?: string[]
}

export interface Booking {
  id: string
  customerId: string
  providerId: string
  serviceType: string
  description: string
  scheduledDate: Date
  duration: number
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled"
  location: {
    address: string
    latitude: number
    longitude: number
  }
  pricing: {
    basePrice: number
    additionalFees?: { name: string; amount: number }[]
    totalAmount: number
  }
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  bookingId: string
  customerId: string
  providerId: string
  rating: number
  comment: string
  photos?: string[]
  createdAt: Date
}

export interface Message {
  id: string
  bookingId: string
  senderId: string
  receiverId: string
  content: string
  type: "text" | "image" | "file"
  timestamp: Date
  read: boolean
}

export interface Payment {
  id: string
  bookingId: string
  amount: number
  currency: string
  status: "pending" | "completed" | "failed" | "refunded"
  paymentMethod: string
  transactionId?: string
  createdAt: Date
}
