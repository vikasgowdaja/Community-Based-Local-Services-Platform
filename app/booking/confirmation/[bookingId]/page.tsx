"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Calendar, Clock, MapPin, Phone, MessageCircle, Star } from "lucide-react"
import Link from "next/link"

interface ConfirmationPageProps {
  params: {
    bookingId: string
  }
}

export default function BookingConfirmationPage({ params }: ConfirmationPageProps) {
  // Mock booking data (in real app, fetch based on bookingId)
  const booking = {
    id: params.bookingId,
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
    bookingNumber: "LC-" + params.bookingId.slice(-6).toUpperCase(),
    createdAt: new Date().toLocaleDateString(),
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground">
              Your service has been booked successfully. You'll receive a confirmation email shortly.
            </p>
          </div>

          {/* Booking Details */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Booking Details</CardTitle>
                  <CardDescription>Booking #{booking.bookingNumber}</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {booking.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Service Info */}
              <div>
                <h3 className="font-medium mb-3">Service Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service:</span>
                    <span className="font-medium">{booking.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{booking.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Price:</span>
                    <span className="font-medium">${booking.estimatedPrice}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Schedule Info */}
              <div>
                <h3 className="font-medium mb-3">Schedule</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span>{booking.time}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span>{booking.address}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Provider Info */}
              <div>
                <h3 className="font-medium mb-3">Service Provider</h3>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={booking.provider.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {booking.provider.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium">{booking.provider.businessName}</h4>
                      {booking.provider.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{booking.provider.name}</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm">{booking.provider.rating}</span>
                      <span className="text-sm text-muted-foreground ml-1">
                        ({booking.provider.reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contact Info */}
              <div>
                <h3 className="font-medium mb-3">Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer:</span>
                    <span className="font-medium">{booking.customer.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium">{booking.customer.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span className="font-medium">{booking.phone}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Service Description */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Service Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{booking.description}</p>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Confirmation Email</p>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a confirmation email with all booking details
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Provider Contact</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.provider.businessName} will contact you to confirm details
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Service Day</p>
                    <p className="text-sm text-muted-foreground">Be available at the scheduled time and location</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1">
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
            <Button variant="outline" asChild className="flex-1 bg-transparent">
              <Link href="/services">Book Another Service</Link>
            </Button>
          </div>

          {/* Support */}
          <div className="text-center mt-8 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Need help or have questions about your booking?</p>
            <Button variant="link" className="h-auto p-0">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
