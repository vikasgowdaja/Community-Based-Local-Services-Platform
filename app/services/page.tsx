"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, MapPin, Star, Filter, Heart, MessageCircle } from "lucide-react"
import Link from "next/link"
import { SERVICE_CATEGORIES } from "@/lib/constants"

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 200])
  const [sortBy, setSortBy] = useState("rating")

  // Mock service providers data
  const providers = [
    {
      id: "1",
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
      services: ["Pipe Repair", "Faucet Installation", "Water Heater", "Emergency Plumbing"],
    },
    {
      id: "2",
      name: "Sarah Davis",
      businessName: "Sarah's Tutoring",
      category: "Education",
      rating: 5.0,
      reviewCount: 89,
      hourlyRate: 45,
      location: "1.8 miles away",
      avatar: "/placeholder.svg",
      verified: true,
      responseTime: "Usually responds in 30 minutes",
      description:
        "Math and science tutoring for all grade levels. Patient, experienced, and results-oriented approach.",
      services: ["Math Tutoring", "Science Help", "Test Prep", "Homework Support"],
    },
    {
      id: "3",
      name: "Clean & Shine Team",
      businessName: "Clean & Shine",
      category: "Cleaning",
      rating: 4.8,
      reviewCount: 203,
      hourlyRate: 35,
      location: "3.1 miles away",
      avatar: "/placeholder.svg",
      verified: true,
      responseTime: "Usually responds in 2 hours",
      description: "Professional cleaning services for homes and offices. Eco-friendly products and reliable team.",
      services: ["House Cleaning", "Deep Cleaning", "Office Cleaning", "Move-in/out Cleaning"],
    },
    {
      id: "4",
      name: "Tom Wilson",
      businessName: "Wilson Electric",
      category: "Electrical",
      rating: 4.7,
      reviewCount: 156,
      hourlyRate: 85,
      location: "4.2 miles away",
      avatar: "/placeholder.svg",
      verified: true,
      responseTime: "Usually responds in 1 hour",
      description:
        "Licensed electrician providing safe and reliable electrical services for residential and commercial properties.",
      services: ["Wiring", "Outlet Installation", "Panel Upgrades", "Lighting"],
    },
    {
      id: "5",
      name: "Green Thumb Services",
      businessName: "Green Thumb",
      category: "Landscaping",
      rating: 4.6,
      reviewCount: 94,
      hourlyRate: 50,
      location: "2.7 miles away",
      avatar: "/placeholder.svg",
      verified: false,
      responseTime: "Usually responds in 3 hours",
      description:
        "Complete landscaping and lawn care services. Transform your outdoor space with professional expertise.",
      services: ["Lawn Mowing", "Garden Design", "Tree Trimming", "Seasonal Cleanup"],
    },
  ]

  const filteredProviders = providers.filter((provider) => {
    const matchesSearch =
      provider.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.services.some((service) => service.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory =
      selectedCategory === "all" || provider.category.toLowerCase().includes(selectedCategory.toLowerCase())

    const matchesPrice = provider.hourlyRate >= priceRange[0] && provider.hourlyRate <= priceRange[1]

    return matchesSearch && matchesCategory && matchesPrice
  })

  const sortedProviders = [...filteredProviders].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating
      case "price-low":
        return a.hourlyRate - b.hourlyRate
      case "price-high":
        return b.hourlyRate - a.hourlyRate
      case "reviews":
        return b.reviewCount - a.reviewCount
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">LC</span>
              </div>
              <span className="text-xl font-bold text-foreground">LocalConnect</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/auth/login" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Link>
              <Button asChild>
                <Link href="/auth/register">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">Find Local Services</h1>

          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for services..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Enter your location"
                    className="pl-10"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <Button size="lg">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-3 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {SERVICE_CATEGORIES.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}/hour
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={200}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="reviews">Most Reviews</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">{sortedProviders.length} service providers found</p>
            </div>

            <div className="space-y-6">
              {sortedProviders.map((provider) => (
                <Card key={provider.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={provider.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {provider.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold">{provider.businessName}</h3>
                            {provider.verified && (
                              <Badge variant="secondary" className="text-xs">
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{provider.name}</p>
                          <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                              <span className="text-sm font-medium">{provider.rating}</span>
                              <span className="text-sm text-muted-foreground ml-1">
                                ({provider.reviewCount} reviews)
                              </span>
                            </div>
                            <span className="text-sm text-muted-foreground">{provider.location}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{provider.description}</p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {provider.services.slice(0, 3).map((service) => (
                              <Badge key={service} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                            {provider.services.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{provider.services.length - 3} more
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{provider.responseTime}</p>
                        </div>
                      </div>

                      <div className="md:text-right space-y-3">
                        <div>
                          <p className="text-2xl font-bold">${provider.hourlyRate}</p>
                          <p className="text-sm text-muted-foreground">per hour</p>
                        </div>
                        <div className="space-y-2">
                          <Button className="w-full" asChild>
                            <Link href={`/book/${provider.id}`}>Book Now</Link>
                          </Button>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Message
                            </Button>
                            <Button variant="outline" size="sm">
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedProviders.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No services found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your search criteria or location</p>
                  <Button variant="outline">Clear Filters</Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
