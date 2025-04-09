"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PropertyCard from "@/components/property-card";
import {
  Home,
  Building,
  Landmark,
  Bookmark,
  Star,
  MessageSquare,
  BookOpen,
} from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  town: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
  latitude: number;
  longitude: number;
}

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchProperties = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/properties", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setProperties(data);
      } catch (err) {
        setError("Failed to load properties. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [router]);

  if (loading) return <p>Loading properties...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section with Moving Gradient */}
      <section className="mb-12 relative overflow-visible rounded-xl">
        <div className="absolute inset-0 animate-gradient-x bg-gradient-to-r from-[#3a4f8f] via-[#4a5f9f] to-[#0061e0] bg-[length:400%_400%] z-0"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.jpg')] opacity-10 bg-cover bg-center z-0"></div>

        <div className="relative z-10 py-16 px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Your Property Choices, All In One Place.
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
          Find Your Dream Home Today
          </p>

          {/* Removed the 3 circle bubbles with numeric values */}

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { href: "/discover", label: "Discover Properties" },
              { href: "/explore", label: "Explore Estates" },
            ].map((btn, index) => (
              <Link key={index} href={btn.href}>
                <Button className="bg-white text-[#3a4f8f] hover:bg-white/90 font-medium px-6">
                  {btn.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">
          Featured Listings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.length > 0 ? (
            properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))
          ) : (
            <p className="text-center col-span-full">No properties found</p>
          )}
        </div>
      </section>

      {/* Grants Eligibility Section - Redesigned with Lighter Colors */}
      <section className="mb-12 rounded-xl overflow-visible shadow-lg">
        <div className="bg-gradient-to-br from-[#325fe6] to-[#507ee6] text-white p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Am I Eligible for Any Grants?
          </h2>
          <p className="text-lg mb-0 max-w-3xl mx-auto">
            Find out which housing grants you may qualify for based on your
            personal and financial information.
          </p>
        </div>

        <div className="bg-white p-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#f8fafc] p-6 rounded-lg border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-[#0061e0] text-xl font-bold">1</span>
                </div>
                <h3 className="font-semibold text-[#0d263b] mb-2 text-center">
                  Available Grants
                </h3>
                <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                  <li>First-Time Homebuyer Grant</li>
                  <li>Family Housing Grant</li>
                  <li>Proximity Housing Grant</li>
                  <li>Enhanced CPF Housing Grant</li>
                  <li>Singles Grant</li>
                </ul>
              </div>

              <div className="bg-[#f8fafc] p-6 rounded-lg border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-[#0061e0] text-xl font-bold">2</span>
                </div>
                <h3 className="font-semibold text-[#0d263b] mb-2 text-center">
                  Benefits
                </h3>
                <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                  <li>Up to $80,000 in financial assistance</li>
                  <li>Reduced down payment requirements</li>
                  <li>Lower monthly mortgage payments</li>
                  <li>Personalized grant recommendations</li>
                  <li>Simplified application process</li>
                </ul>
              </div>

              <div className="bg-[#f8fafc] p-6 rounded-lg border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-[#0061e0] text-xl font-bold">3</span>
                </div>
                <h3 className="font-semibold text-[#0d263b] mb-2 text-center">
                  How It Works
                </h3>
                <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
                  <li>Fill out a simple eligibility form</li>
                  <li>Get instant results based on your profile</li>
                  <li>Receive detailed grant information</li>
                  <li>Learn about application requirements</li>
                  <li>Connect with financial advisors</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <Link href="/finance">
                <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 px-8 py-6 text-lg">
                  Check My Eligibility
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                Eligibility for grants is subject to various factors including
                income level, household size, citizenship status, and property
                type. Use our calculator for an estimate only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/bookmarked">
          <div className="bg-[#f8fafc] p-6 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <Bookmark className="h-8 w-8 text-[#0061e0] mx-auto mb-2" />
            <h3 className="font-semibold text-[#0d263b] mb-1">My Bookmarks</h3>
            <p className="text-sm text-gray-600">View your saved properties</p>
          </div>
        </Link>

        <Link href="/my-blogs">
          <div className="bg-[#f8fafc] p-6 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <BookOpen className="h-8 w-8 text-[#0061e0] mx-auto mb-2" />
            <h3 className="font-semibold text-[#0d263b] mb-1">My Blogs</h3>
            <p className="text-sm text-gray-600">
              View and manage your blog posts
            </p>
          </div>
        </Link>
      </section>

      {/* FAQ Section */}
      <section className="bg-white rounded-lg p-6 mb-12">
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

      {/* Contact Us Section */}
      <section className="mb-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl overflow-visible shadow-lg">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#0d263b] mb-2">Contact Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have questions or need assistance? Our team is here to help you with all your property needs.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>

              <div className="text-center">
                <Button className="bg-[#0061e0] hover:bg-blue-700 text-white px-8 py-2 rounded-md">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}