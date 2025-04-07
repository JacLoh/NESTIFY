"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import emailjs from "emailjs-com"
import { useParams } from 'next/navigation'

export default function InterestedPage() {
  const params = useParams()
  const propertyId = params?.id as string

  // All state declarations
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "buying",
    timeframe: "1-3months",
    financing: "pre-approved",
    viewingMethod: "in-person",
    contactMethod: "email",
    message: "",
    termsAccepted: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch property data
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/properties/${propertyId}`, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          mode: 'cors'
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch property: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Property data:', data);
        setProperty(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch property");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId]);

  if (loading) {
    return <div className="container mx-auto p-6">Loading property details...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-6 text-red-500">Error: {error}</div>;
  }

  if (!property) {
    return <div className="container mx-auto p-6">Property not found</div>;
  }

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value, type, checked } = e.target as HTMLInputElement
    setFormData((prev) => ({ ...prev, [id]: type === "checkbox" ? checked : value }))
    
    // Clear error for this field when user makes changes
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[id]
        return newErrors
      })
    }
  }

  // Handle radio button changes
  const handleRadioChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  // Handle select changes
  const handleSelectChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    // Required fields
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }
    
    // Phone validation (making it required and accepting international formats)
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^[+]?[\d\s\(\)\-]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }
    
    // Terms acceptance
    if (!formData.termsAccepted) {
      newErrors.termsAccepted = "You must accept the terms and conditions"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form before submission
    if (!validateForm()) {
      return
    }

    const emailParams = {
      property_title: property.name || 'Property',
      property_location: `${property.address || ''}, ${property.postalCode || ''}`,
      property_price: property.price ? property.price.toLocaleString() : 'Price on request',
      property_bedrooms: property.numBedrooms || 'N/A',
      property_bathrooms: property.numBathrooms || 'N/A',
      property_sqft: property.floorSize ? `${property.floorSize} sqft` : 'N/A',
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      interest_type: formData.interest,
      timeframe: formData.timeframe,
      financing: formData.financing,
      viewing_method: formData.viewingMethod,
      contact_method: formData.contactMethod,
      message: formData.message || "No additional message provided.",
    };
    console.log("Sending Email with Params:", emailParams);
    emailjs
      .send("service_u2x0cub", "template_duwkm0i", emailParams, "zqLKFB_nWS47-9iWE")
      .then(() => {
        alert("Your interest has been submitted successfully!");
        console.log("email sucessfully sent")
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          interest: "buying",
          timeframe: "1-3months",
          financing: "pre-approved",
          viewingMethod: "in-person",
          contactMethod: "email",
          message: "",
          termsAccepted: false,
        });
      })
      .catch((error) => {
        console.error("Error sending email:", error);
        alert("Failed to send your inquiry. Please try again.");
      });
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">I'm Interested</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Property Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg overflow-hidden sticky top-20">
            <div className="relative h-48">
              <Image
                src={property.image_url || "/placeholder.svg"}
                alt={property.title || 'Property'}
                width={400}
                height={200}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="p-4">
              <h2 className="font-semibold text-lg mb-1">{property.title || 'Property'}</h2>
              <div className="flex items-center text-[#7c8893] text-sm mb-2">
                <MapPin size={14} className="mr-1" />
                <span>{property.location || 'Location not available'}</span>
              </div>
              <div className="text-[#f6363a] font-semibold mb-3">
                {property.price ? `$${property.price}` : 'Price on request'}
              </div>
              <div className="flex justify-between text-sm text-[#7c8893] mb-4">
                <div>{property.bedrooms || 'N/A'} Beds</div>
                <div>{property.bathrooms || 'N/A'} Baths</div>
                <div>{property.floor_size ? `${property.floor_size} sqft` : 'N/A'}</div>
              </div>
              <Link href={`/property/${property.id}`}>
                <Button variant="outline" size="sm" className="w-full">
                  View Property Details
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Interest Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl font-semibold text-[#0d263b] mb-4">Express Your Interest</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Personal Information */}
              <div>
                <h3 className="font-medium mb-3">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                      First Name*
                    </label>
                    <Input 
                      id="firstName" 
                      placeholder="John" 
                      value={formData.firstName} 
                      onChange={handleChange}
                      className={errors.firstName ? "border-red-500" : ""} 
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                      Last Name*
                    </label>
                    <Input 
                      id="lastName" 
                      placeholder="Doe" 
                      value={formData.lastName} 
                      onChange={handleChange}
                      className={errors.lastName ? "border-red-500" : ""}  
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email Address*
                    </label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      value={formData.email} 
                      onChange={handleChange}
                      className={errors.email ? "border-red-500" : ""} 
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1">
                      Phone Number*
                    </label>
                    <Input 
                      id="phone" 
                      placeholder="+1 (555) 123-4567" 
                      value={formData.phone} 
                      onChange={handleChange}
                      className={errors.phone ? "border-red-500" : ""} 
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Interest Details */}
              <div>
                <h3 className="font-medium mb-3">Interest Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">I am interested in:</label>
                    <RadioGroup 
                      value={formData.interest} 
                      onValueChange={(value) => handleRadioChange("interest", value)}
                    >
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="buying" id="interest-buying" />
                          <Label htmlFor="interest-buying">Buying</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="renting" id="interest-renting" />
                          <Label htmlFor="interest-renting">Renting</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="investing" id="interest-investing" />
                          <Label htmlFor="interest-investing">Investing</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <label htmlFor="timeframe" className="block text-sm font-medium mb-1">
                      Timeframe
                    </label>
                    <Select 
                      value={formData.timeframe}
                      onValueChange={(value) => handleSelectChange("timeframe", value)}
                    >
                      <SelectTrigger id="timeframe">
                        <SelectValue placeholder="Select timeframe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediately">Immediately</SelectItem>
                        <SelectItem value="1-3months">1-3 months</SelectItem>
                        <SelectItem value="3-6months">3-6 months</SelectItem>
                        <SelectItem value="6-12months">6-12 months</SelectItem>
                        <SelectItem value="12+months">12+ months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label htmlFor="financing" className="block text-sm font-medium mb-1">
                      Financing Status
                    </label>
                    <Select 
                      value={formData.financing}
                      onValueChange={(value) => handleSelectChange("financing", value)}
                    >
                      <SelectTrigger id="financing">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pre-approved">Pre-approved</SelectItem>
                        <SelectItem value="cash">Cash buyer</SelectItem>
                        <SelectItem value="need-financing">Need financing</SelectItem>
                        <SelectItem value="not-sure">Not sure yet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Additional Information
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Please share any specific questions or requirements you have about this property..."
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Viewing Preferences */}
              <div>
                <h3 className="font-medium mb-3">Viewing Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred viewing method:</label>
                    <RadioGroup 
                      value={formData.viewingMethod}
                      onValueChange={(value) => handleRadioChange("viewingMethod", value)}
                    >
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="in-person" id="viewing-in-person" />
                          <Label htmlFor="viewing-in-person">In-person</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="virtual" id="viewing-virtual" />
                          <Label htmlFor="viewing-virtual">Virtual tour</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="both" id="viewing-both" />
                          <Label htmlFor="viewing-both">Either</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred contact method:</label>
                    <RadioGroup 
                      value={formData.contactMethod}
                      onValueChange={(value) => handleRadioChange("contactMethod", value)}
                    >
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="email" id="contact-email" />
                          <Label htmlFor="contact-email">Email</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="phone" id="contact-phone" />
                          <Label htmlFor="contact-phone">Phone</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="text" id="contact-text" />
                          <Label htmlFor="contact-text">Text</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>

              {/* Terms and Submit */}
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox 
                    id="termsAccepted" 
                    checked={formData.termsAccepted}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, termsAccepted: checked === true }))
                    }
                    className={errors.termsAccepted ? "border-red-500" : ""}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="termsAccepted"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the terms and conditions*
                    </label>
                    <p className="text-sm text-muted-foreground">
                      By submitting this form, you agree to our{" "}
                      <Link href="#" className="text-[#0061e0] hover:underline">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link href="#" className="text-[#0061e0] hover:underline">
                        Terms of Service
                      </Link>
                      .
                    </p>
                    {errors.termsAccepted && <p className="text-red-500 text-xs">{errors.termsAccepted}</p>}
                  </div>
                </div>

                <Button type="submit" className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full">Submit Interest</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}