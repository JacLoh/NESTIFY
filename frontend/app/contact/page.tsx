"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react"
import emailjs from "emailjs-com";

// Import the dynamic map component
const Map = dynamic(() => import("@/app/map/Map"), { ssr: false });

export default function ContactPage() {
  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("zqLKFB_nWS47-9iWE"); // Your EmailJS Public Key
  }, []);

  // State to store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // State for form errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));

    // Clear the error for the field when user starts typing
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  // Validate form before sending
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("📩 Form submission started...");

    if (!validateForm()) {
      console.log("❌ Form validation failed:", errors);
      return;
    }

    const emailParams = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    console.log("📤 Sending email with params:", emailParams);

    emailjs
      .send("service_u2x0cub", "template_x596k1y", emailParams)
      .then((response) => {
        console.log("✅ Email sent successfully:", response);
        alert("Your message has been sent successfully!");

        // Reset form
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((error) => {
        console.error("🚨 Error sending email:", error);
        alert("Failed to send your message. Please try again.");
      });
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">Contact Us</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Contact Form */}
        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold text-[#0d263b] mb-4">Send Us a Message</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Your Name*
                </label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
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
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-1">
                Subject*
              </label>
              <Input
                id="subject"
                placeholder="How can we help you?"
                value={formData.subject}
                onChange={handleChange}
                className={errors.subject ? "border-red-500" : ""}
              />
              {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">
                Message*
              </label>
              <Textarea
                id="message"
                placeholder="Your message here..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? "border-red-500" : ""}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full">
              Send Message
            </Button>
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
            <Map 
  properties={[
    { 
      id: 1, 
      title: "Our Office", 
      location: "123 Property St, New York, NY 10001",
      lat: 40.7128, 
      lon: -74.006, 
      price: 500000,      
      bedrooms: 3,         
      bathrooms: 2,        
      sqft: 1200         
    }
  ]} 
/>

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

