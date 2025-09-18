"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Star, MapPin, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface BookingPageProps {
  params: {
    providerId: string
  }
}

export default function BookingPage({ params }: BookingPageProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [duration, setDuration] = useState("60")
  const [isLoading, setIsLoading] = useState(false)
  const [bookingData, setBookingData] = useState({
    description: "",
    address: "",
    phone: "",
    specialRequests: "",
  })
  const router = useRouter()

  // Mock provider data (in real app, fetch based on providerId)
  const provider = {
    id: params.providerId,
    name: "Mike Johnson",
    businessName: "Mike's Plumbing",
    category: "Plumbing",
    rating: 4.9,
    reviewCount: 127,
    hourlyRate: 75,
    location: "2.3 miles away",
    avatar: "/placeholder.svg",
    verified: true,
    responseTime: "Usually responds in 1 hour",
    description:
      "Professional plumbing services with 15+ years experience. Specializing in repairs, installations, and emergency services.",
    services: [
      { name: "Pipe Repair", price: 75, duration: 60 },
      { name: "Faucet Installation", price: 100, duration: 90 },
      { name: "Water Heater Repair", price: 150, duration: 120 },
      { name: "Emergency Plumbing", price: 125, duration: 60 },
    ],
    availability: {
      monday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      tuesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      wednesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      thursday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
      friday: ["09:00", "10:00", "11:00", "14:00", "15:00"],
      saturday: ["10:00", "11:00", "12:00", "13:00"],
      sunday: [],
    },
  }

  const selectedServiceData = provider.services.find((s) => s.name === selectedService)
  const estimatedPrice = selectedServiceData
    ? selectedServiceData.price
    : provider.hourlyRate * (Number.parseInt(duration) / 60)

  const getAvailableTimesForDate = (date: Date) => {
    const dayName = date.toLocaleDateString("en-US", { weekday: "lowercase" })
    return provider.availability[dayName as keyof typeof provider.availability] || []
  }

  const availableTimes = selectedDate ? getAvailableTimesForDate(selectedDate) : []

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Redirect to booking confirmation
    router.push(`/booking/confirmation/${Date.now()}`)
    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link href="/services" className="inline-flex items-center text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to services
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Provider Info */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={provider.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {provider.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h2 className="text-lg font-semibold">{provider.businessName}</h2>
                      {provider.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{provider.name}</p>
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                      <span className="text-sm text-muted-foreground ml-1">({provider.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {provider.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    {provider.responseTime}
                  </div>
                  <div className="flex items-center text-sm">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="font-medium">${provider.hourlyRate}/hour</span>
                  </div>
                  <Separator />
                  <p className="text-sm text-muted-foreground">{provider.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Book a Service</CardTitle>
                <CardDescription>Schedule your appointment with {provider.businessName}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection */}
                  <div className="space-y-4">
                    <Label>Select Service</Label>
                    <div className="grid gap-3">
                      {provider.services.map((service) => (
                        <div
                          key={service.name}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedService === service.name
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => {
                            setSelectedService(service.name)
                            setDuration(service.duration.toString())
                          }}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="font-medium">{service.name}</h3>
                              <p className="text-sm text-muted-foreground">{service.duration} minutes</p>
                            </div>
                            <span className="font-medium">${service.price}</span>
                          </div>
                        </div>
                      ))}
                      <div
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedService === "custom"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedService("custom")}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-medium">Custom Service</h3>
                            <p className="text-sm text-muted-foreground">Hourly rate based on duration</p>
                          </div>
                          <span className="font-medium">${provider.hourlyRate}/hour</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedService === "custom" && (
                    <div>
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Select value={duration} onValueChange={setDuration}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="90">1.5 hours</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                          <SelectItem value="180">3 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Date Selection */}
                  <div className="space-y-4">
                    <Label>Select Date</Label>
                    <div className="flex justify-center">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => {
                          const today = new Date()
                          today.setHours(0, 0, 0, 0)
                          return date < today
                        }}
                        className="rounded-md border"
                      />
                    </div>
                  </div>

                  {/* Time Selection */}
                  {selectedDate && (
                    <div className="space-y-4">
                      <Label>Select Time</Label>
                      {availableTimes.length > 0 ? (
                        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                          {availableTimes.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant={selectedTime === time ? "default" : "outline"}
                              onClick={() => setSelectedTime(time)}
                              className="h-12"
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground p-4 border rounded-lg">
                          No available times for this date. Please select another date.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Service Details */}
                  <div className="space-y-4">
                    <Label htmlFor="description">Service Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what you need help with..."
                      value={bookingData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="address">Service Address</Label>
                    <Input
                      id="address"
                      placeholder="Where should the service be performed?"
                      value={bookingData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Your contact number"
                      value={bookingData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                    <Textarea
                      id="specialRequests"
                      placeholder="Any special instructions or requirements..."
                      value={bookingData.specialRequests}
                      onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                    />
                  </div>

                  {/* Booking Summary */}
                  {selectedService && selectedDate && selectedTime && (
                    <Card className="bg-muted/30">
                      <CardHeader>
                        <CardTitle className="text-lg">Booking Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span>Service:</span>
                          <span className="font-medium">
                            {selectedService === "custom" ? "Custom Service" : selectedService}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date:</span>
                          <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Time:</span>
                          <span className="font-medium">{selectedTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span className="font-medium">{duration} minutes</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-semibold">
                          <span>Estimated Total:</span>
                          <span>${estimatedPrice.toFixed(2)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={!selectedService || !selectedDate || !selectedTime || isLoading}
                  >
                    {isLoading ? "Booking..." : "Book Now"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
