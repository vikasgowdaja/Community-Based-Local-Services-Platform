export interface BookingRequest {
  providerId: string
  customerId: string
  serviceType: string
  description: string
  scheduledDate: Date
  duration: number
  address: string
  phone: string
  specialRequests?: string
  estimatedPrice: number
}

export interface BookingResponse {
  id: string
  status: "pending" | "confirmed" | "cancelled"
  bookingNumber: string
  createdAt: Date
}

export interface TimeSlot {
  time: string
  available: boolean
  booked?: boolean
}

export interface ProviderAvailability {
  date: string
  timeSlots: TimeSlot[]
}

// Mock booking service
export const bookingService = {
  async createBooking(request: BookingRequest): Promise<BookingResponse> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const bookingId = Date.now().toString()
    const bookingNumber = "LC-" + bookingId.slice(-6).toUpperCase()

    return {
      id: bookingId,
      status: "confirmed",
      bookingNumber,
      createdAt: new Date(),
    }
  },

  async getProviderAvailability(providerId: string, date: Date): Promise<ProviderAvailability> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const dayName = date.toLocaleDateString("en-US", { weekday: "lowercase" })

    // Mock availability based on day
    const baseAvailability = {
      monday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      tuesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      wednesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      thursday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      friday: ["09:00", "10:00", "11:00", "14:00", "15:00"],
      saturday: ["10:00", "11:00", "12:00", "13:00"],
      sunday: [],
    }

    const times = baseAvailability[dayName as keyof typeof baseAvailability] || []

    const timeSlots: TimeSlot[] = times.map((time) => ({
      time,
      available: Math.random() > 0.3, // 70% chance of being available
      booked: Math.random() > 0.8, // 20% chance of being booked
    }))

    return {
      date: date.toISOString().split("T")[0],
      timeSlots,
    }
  },

  async getBookingDetails(bookingId: string) {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock booking details
    return {
      id: bookingId,
      status: "confirmed",
      service: "Kitchen Sink Repair",
      description: "Kitchen sink is leaking and needs immediate attention",
      date: "January 15, 2024",
      time: "10:00 AM",
      duration: "60 minutes",
      address: "123 Main St, Anytown, USA",
      phone: "+1 (555) 123-4567",
      estimatedPrice: 150,
      provider: {
        name: "Mike Johnson",
        businessName: "Mike's Plumbing",
        rating: 4.9,
        reviewCount: 127,
        avatar: "/placeholder.svg",
        phone: "+1 (555) 987-6543",
        verified: true,
      },
      customer: {
        name: "John Doe",
        email: "john.doe@email.com",
      },
      bookingNumber: "LC-" + bookingId.slice(-6).toUpperCase(),
      createdAt: new Date().toLocaleDateString(),
    }
  },

  async cancelBooking(bookingId: string): Promise<boolean> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock successful cancellation
    return true
  },

  async rescheduleBooking(bookingId: string, newDate: Date, newTime: string): Promise<boolean> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock successful reschedule
    return true
  },
}
