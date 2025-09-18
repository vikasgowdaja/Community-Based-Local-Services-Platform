export const SERVICE_CATEGORIES = [
  {
    id: "home-maintenance",
    name: "Home Maintenance",
    description: "Plumbing, electrical, HVAC, and general repairs",
    icon: "wrench",
    subcategories: ["Plumbing", "Electrical", "HVAC", "Handyman", "Appliance Repair"],
  },
  {
    id: "cleaning",
    name: "Cleaning Services",
    description: "House cleaning, deep cleaning, and specialized cleaning",
    icon: "sparkles",
    subcategories: ["House Cleaning", "Deep Cleaning", "Carpet Cleaning", "Window Cleaning"],
  },
  {
    id: "education",
    name: "Education & Tutoring",
    description: "Academic tutoring, music lessons, and skill development",
    icon: "book",
    subcategories: ["Math Tutoring", "Language Learning", "Music Lessons", "Test Prep"],
  },
  {
    id: "beauty-wellness",
    name: "Beauty & Wellness",
    description: "Personal care, fitness, and wellness services",
    icon: "heart",
    subcategories: ["Hair Styling", "Massage Therapy", "Personal Training", "Nail Care"],
  },
  {
    id: "outdoor",
    name: "Outdoor Services",
    description: "Landscaping, gardening, and outdoor maintenance",
    icon: "tree",
    subcategories: ["Landscaping", "Lawn Care", "Tree Service", "Snow Removal"],
  },
  {
    id: "technology",
    name: "Technology Support",
    description: "Computer repair, setup, and tech support",
    icon: "laptop",
    subcategories: ["Computer Repair", "Phone Repair", "Smart Home Setup", "Data Recovery"],
  },
]

export const BOOKING_STATUSES = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const

export const PAYMENT_STATUSES = {
  PENDING: "pending",
  COMPLETED: "completed",
  FAILED: "failed",
  REFUNDED: "refunded",
} as const
