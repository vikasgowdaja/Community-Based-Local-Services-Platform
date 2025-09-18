"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Upload, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { SERVICE_CATEGORIES } from "@/lib/constants"

export default function ProviderOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    businessName: "",
    description: "",
    selectedCategories: [] as string[],
    hourlyRate: "",
    serviceRadius: "10",
    availability: {
      monday: { enabled: false, start: "09:00", end: "17:00" },
      tuesday: { enabled: false, start: "09:00", end: "17:00" },
      wednesday: { enabled: false, start: "09:00", end: "17:00" },
      thursday: { enabled: false, start: "09:00", end: "17:00" },
      friday: { enabled: false, start: "09:00", end: "17:00" },
      saturday: { enabled: false, start: "09:00", end: "17:00" },
      sunday: { enabled: false, start: "09:00", end: "17:00" },
    },
    documents: {
      license: null as File | null,
      insurance: null as File | null,
      backgroundCheck: null as File | null,
    },
  })
  const router = useRouter()

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Redirect to provider dashboard
    router.push("/provider/dashboard")
    setIsLoading(false)
  }

  const handleCategoryToggle = (categoryId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedCategories: prev.selectedCategories.includes(categoryId)
        ? prev.selectedCategories.filter((id) => id !== categoryId)
        : [...prev.selectedCategories, categoryId],
    }))
  }

  const handleAvailabilityChange = (day: string, field: string, value: boolean | string) => {
    setFormData((prev) => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day as keyof typeof prev.availability],
          [field]: value,
        },
      },
    }))
  }

  const handleFileUpload = (documentType: string, file: File) => {
    setFormData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [documentType]: file,
      },
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/auth/register"
              className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
            <h1 className="text-3xl font-bold text-foreground mb-2">Become a Service Provider</h1>
            <p className="text-muted-foreground">Complete your profile to start offering services</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>
                Step {currentStep} of {totalSteps}
              </span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {currentStep === 1 && "Business Information"}
                {currentStep === 2 && "Services & Pricing"}
                {currentStep === 3 && "Availability"}
                {currentStep === 4 && "Verification Documents"}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && "Tell us about your business"}
                {currentStep === 2 && "What services do you offer?"}
                {currentStep === 3 && "When are you available?"}
                {currentStep === 4 && "Upload required documents"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Step 1: Business Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      placeholder="e.g., Mike's Plumbing Services"
                      value={formData.businessName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, businessName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Business Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your services, experience, and what makes you unique..."
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="serviceRadius">Service Radius (km)</Label>
                    <Input
                      id="serviceRadius"
                      type="number"
                      placeholder="10"
                      value={formData.serviceRadius}
                      onChange={(e) => setFormData((prev) => ({ ...prev, serviceRadius: e.target.value }))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      How far are you willing to travel for services?
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Services & Pricing */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <Label>Select Your Service Categories</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Choose all categories that apply to your services
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SERVICE_CATEGORIES.map((category) => (
                        <div
                          key={category.id}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            formData.selectedCategories.includes(category.id)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => handleCategoryToggle(category.id)}
                        >
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              checked={formData.selectedCategories.includes(category.id)}
                              onChange={() => handleCategoryToggle(category.id)}
                            />
                            <div>
                              <h3 className="font-medium">{category.name}</h3>
                              <p className="text-sm text-muted-foreground">{category.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="hourlyRate">Hourly Rate (USD)</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      placeholder="50"
                      value={formData.hourlyRate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, hourlyRate: e.target.value }))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      You can set custom rates for specific services later
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Availability */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label>Weekly Availability</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Set your general availability. You can adjust this later.
                    </p>
                  </div>
                  {Object.entries(formData.availability).map(([day, schedule]) => (
                    <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                      <div className="flex items-center space-x-2 min-w-[120px]">
                        <Checkbox
                          checked={schedule.enabled}
                          onCheckedChange={(checked) => handleAvailabilityChange(day, "enabled", checked as boolean)}
                        />
                        <Label className="capitalize">{day}</Label>
                      </div>
                      {schedule.enabled && (
                        <div className="flex items-center space-x-2">
                          <Input
                            type="time"
                            value={schedule.start}
                            onChange={(e) => handleAvailabilityChange(day, "start", e.target.value)}
                            className="w-32"
                          />
                          <span className="text-muted-foreground">to</span>
                          <Input
                            type="time"
                            value={schedule.end}
                            onChange={(e) => handleAvailabilityChange(day, "end", e.target.value)}
                            className="w-32"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Step 4: Documents */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <Label>Verification Documents</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Upload documents to verify your credentials and build trust with customers
                    </p>
                  </div>

                  {[
                    { key: "license", label: "Business License", required: true },
                    { key: "insurance", label: "Insurance Certificate", required: true },
                    { key: "backgroundCheck", label: "Background Check", required: false },
                  ].map((doc) => (
                    <div key={doc.key} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>{doc.label}</Label>
                        {doc.required && <Badge variant="secondary">Required</Badge>}
                      </div>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                        {formData.documents[doc.key as keyof typeof formData.documents] ? (
                          <div className="flex items-center justify-center space-x-2 text-green-600">
                            <CheckCircle className="h-5 w-5" />
                            <span>{formData.documents[doc.key as keyof typeof formData.documents]?.name}</span>
                          </div>
                        ) : (
                          <div>
                            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
                            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) {
                                  handleFileUpload(doc.key, file)
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button onClick={handleNext}>
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} disabled={isLoading}>
                    {isLoading ? "Setting up your profile..." : "Complete Setup"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
