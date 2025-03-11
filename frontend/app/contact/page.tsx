"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import dynamic from "next/dynamic";
import React from "react"

// Import the dynamic map component
const Map = dynamic(() => import("../../components/map/Map"), { ssr: false });

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">Contact Us</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Form */}
        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold text-[#0d263b] mb-4">Send Us a Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Your Name
                </label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-1">
                Subject
              </label>
              <Input id="subject" placeholder="How can we help you?" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">
                Message
              </label>
              <Textarea id="message" placeholder="Your message here..." rows={5} />
            </div>
            <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full">Send Message</Button>
          </form>
        </div>

        {/* Contact Information */}
        <div>
          <div className="bg-white rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-[#0d263b] mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-[#0061e0] mt-0.5 mr-3" />
                <div>
                  <h3 className="font-medium">Address</h3>
                  <p className="text-[#7c8893]">123 Property St, New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-[#0061e0] mt-0.5 mr-3" />
                <div>
                  <h3 className="font-medium">Phone</h3>
                  <p className="text-[#7c8893]">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-[#0061e0] mt-0.5 mr-3" />
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-[#7c8893]">info@propertyfinder.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-[#0061e0] mt-0.5 mr-3" />
                <div>
                  <h3 className="font-medium">Working Hours</h3>
                  <p className="text-[#7c8893]">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-[#7c8893]">Sat: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-lg p-6 h-[250px] overflow-hidden">
            <Map properties={[{
              id: 1, title: "Our Office", location: "123 Property St, New York, NY 10001", lat: 40.7128, lon: -74.006,
              price: 0,
              bedrooms: 0,
              bathrooms: 0,
              sqft: 0
            }]} />
          </div>
          </div>
        </div>


      {/* FAQ Section */}
      <section className="bg-white rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#0d263b] mb-4">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">How do I schedule a property viewing?</h3>
            <p className="text-[#7c8893]">
              You can schedule a viewing by clicking the "I'm Interested" button on any property listing, or by
              contacting our team directly.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">What documents do I need to rent a property?</h3>
            <p className="text-[#7c8893]">
              Typically, you'll need proof of income, identification, references, and a security deposit to rent a
              property.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">How long does the buying process take?</h3>
            <p className="text-[#7c8893]">
              The buying process can take anywhere from 30-90 days, depending on financing, inspections, and other
              factors.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Do you offer virtual tours?</h3>
            <p className="text-[#7c8893]">
              Yes, many of our properties offer virtual tours. Look for the virtual tour icon on property listings.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

