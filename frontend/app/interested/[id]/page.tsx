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

export default function InterestedPage({ params }: { params: { id: string } }) {
  // This would normally fetch the property data based on the ID
  const property = {
    id: params.id,
    title: "Pearl St, 98, 121 Pearl St, Apt 4",
    location: "New York, NY",
    price: 2800000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1400,
    imageUrl: "/placeholder.svg?height=200&width=400",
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
                src={property.imageUrl || "/placeholder.svg"}
                alt={property.title}
                width={400}
                height={200}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="font-semibold text-lg mb-1">{property.title}</h2>
              <div className="flex items-center text-[#7c8893] text-sm mb-2">
                <MapPin size={14} className="mr-1" />
                <span>{property.location}</span>
              </div>
              <div className="text-[#f6363a] font-semibold mb-3">${property.price.toLocaleString()}</div>
              <div className="flex justify-between text-sm text-[#7c8893] mb-4">
                <div>{property.bedrooms} Beds</div>
                <div>{property.bathrooms} Baths</div>
                <div>{property.sqft} Sq Ft</div>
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
            <form className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="font-medium mb-3">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                      First Name
                    </label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                      Last Name
                    </label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1">
                      Phone Number
                    </label>
                    <Input id="phone" placeholder="(555) 123-4567" />
                  </div>
                </div>
              </div>

              {/* Interest Details */}
              <div>
                <h3 className="font-medium mb-3">Interest Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">I am interested in:</label>
                    <RadioGroup defaultValue="buying">
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="buying" id="buying" />
                          <Label htmlFor="buying">Buying</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="renting" id="renting" />
                          <Label htmlFor="renting">Renting</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="investing" id="investing" />
                          <Label htmlFor="investing">Investing</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <label htmlFor="timeframe" className="block text-sm font-medium mb-1">
                      Timeframe
                    </label>
                    <Select defaultValue="1-3months">
                      <SelectTrigger>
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
                    <Select defaultValue="pre-approved">
                      <SelectTrigger>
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
                    <RadioGroup defaultValue="in-person">
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="in-person" id="in-person" />
                          <Label htmlFor="in-person">In-person</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="virtual" id="virtual" />
                          <Label htmlFor="virtual">Virtual tour</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="both" id="both" />
                          <Label htmlFor="both">Either</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred contact method:</label>
                    <RadioGroup defaultValue="email">
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="email" id="email-contact" />
                          <Label htmlFor="email-contact">Email</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="phone" id="phone-contact" />
                          <Label htmlFor="phone-contact">Phone</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="text" id="text-contact" />
                          <Label htmlFor="text-contact">Text</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>

              {/* Terms and Submit */}
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox id="terms" />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the terms and conditions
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
                  </div>
                </div>

                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full">Submit Interest</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

