import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PropertyCard from "@/components/property-card"
import { Home, Building, Landmark } from "lucide-react"
import React from "react"

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12 bg-white rounded-lg p-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0d263b] mb-4">
          Your Property Choices,
          <br />
          All in One Page
        </h1>
        <div className="flex justify-center gap-8 mt-8">
          <div className="text-center">
            <div className="bg-[#f4f9ff] rounded-full w-24 h-24 flex flex-col items-center justify-center mx-auto mb-2">
              <Home className="h-8 w-8 text-[#0061e0] mb-1" />
              <span className="text-2xl font-bold text-[#0d263b]">358</span>
            </div>
            <span className="text-sm">Homes Matched</span>
          </div>
          <div className="text-center">
            <div className="bg-[#f4f9ff] rounded-full w-24 h-24 flex flex-col items-center justify-center mx-auto mb-2">
              <Building className="h-8 w-8 text-[#0061e0] mb-1" />
              <span className="text-2xl font-bold text-[#0d263b]">68</span>
            </div>
            <span className="text-sm">Properties Available</span>
          </div>
          <div className="text-center">
            <div className="bg-[#f4f9ff] rounded-full w-24 h-24 flex flex-col items-center justify-center mx-auto mb-2">
              <Landmark className="h-8 w-8 text-[#0061e0] mb-1" />
              <span className="text-2xl font-bold text-[#0d263b]">14,000</span>
            </div>
            <span className="text-sm">Estates</span>
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/discover">
            <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90">Discover Properties</Button>
          </Link>
          <Link href="/explore">
            <Button variant="outline">Explore Estates</Button>
          </Link>
        </div>
      </section>

      {/* Latest Property Listings */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#0d263b]">Latest Property Listings</h2>
          <Link href="/discover" className="text-[#0061e0] text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 1,
              title: "Pearl St, Apt 1",
              location: "New York, NY",
              price: 2800000,
              bedrooms: 3,
              bathrooms: 2,
              sqft: 1400,
            },
            {
              id: 2,
              title: "Madison Ave, Apt 4B",
              location: "New York, NY",
              price: 1950000,
              bedrooms: 2,
              bathrooms: 2,
              sqft: 1200,
            },
            {
              id: 3,
              title: "Park Ave, Apt 7C",
              location: "New York, NY",
              price: 3200000,
              bedrooms: 4,
              bathrooms: 3,
              sqft: 1800,
            },
            {
              id: 4,
              title: "5th Ave, Penthouse",
              location: "New York, NY",
              price: 5500000,
              bedrooms: 5,
              bathrooms: 4,
              sqft: 2500,
            },
          ].map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </section>

      {/* Managing Finances Section */}
      <section className="mb-12 bg-white rounded-lg p-8">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Managing Finances</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f4f9ff] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Mortgage Calculator</h3>
            <p className="text-[#7c8893] mb-4">Estimate your monthly mortgage payments</p>
            <Button variant="outline" className="w-full">
              Calculate Now
            </Button>
          </div>
          <div className="bg-[#f4f9ff] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Affordability Calculator</h3>
            <p className="text-[#7c8893] mb-4">Find out how much you can afford to borrow</p>
            <Button variant="outline" className="w-full">
              Check Affordability
            </Button>
          </div>
          <div className="bg-[#f4f9ff] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Financial Advice</h3>
            <p className="text-[#7c8893] mb-4">Get expert advice on property financing</p>
            <Button variant="outline" className="w-full">
              Get Advice
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#0d263b] mb-6">Featured Listings</h2>
        <Tabs defaultValue="all">
          <TabsList className="w-full bg-white mb-6">
            <TabsTrigger value="all" className="flex-1">
              All
            </TabsTrigger>
            <TabsTrigger value="sale" className="flex-1">
              For Sale
            </TabsTrigger>
            <TabsTrigger value="rent" className="flex-1">
              For Rent
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 5,
                  title: "Broadway, Apt 12",
                  location: "New York, NY",
                  price: 3100000,
                  bedrooms: 3,
                  bathrooms: 3,
                  sqft: 1600,
                },
                {
                  id: 6,
                  title: "Lexington Ave, Apt 8D",
                  location: "New York, NY",
                  price: 2400000,
                  bedrooms: 2,
                  bathrooms: 2,
                  sqft: 1300,
                },
                {
                  id: 7,
                  title: "Central Park West, Apt 3",
                  location: "New York, NY",
                  price: 4200000,
                  bedrooms: 4,
                  bathrooms: 3,
                  sqft: 2100,
                },
                {
                  id: 8,
                  title: "Wall Street, Apt 15B",
                  location: "New York, NY",
                  price: 1800000,
                  bedrooms: 1,
                  bathrooms: 1,
                  sqft: 950,
                },
              ].map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="sale" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 9,
                  title: "Broadway, Apt 12",
                  location: "New York, NY",
                  price: 3100000,
                  bedrooms: 3,
                  bathrooms: 3,
                  sqft: 1600,
                },
                {
                  id: 10,
                  title: "Lexington Ave, Apt 8D",
                  location: "New York, NY",
                  price: 2400000,
                  bedrooms: 2,
                  bathrooms: 2,
                  sqft: 1300,
                },
              ].map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="rent" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 11,
                  title: "Central Park West, Apt 3",
                  location: "New York, NY",
                  price: 12000,
                  bedrooms: 4,
                  bathrooms: 3,
                  sqft: 2100,
                },
                {
                  id: 12,
                  title: "Wall Street, Apt 15B",
                  location: "New York, NY",
                  price: 6500,
                  bedrooms: 1,
                  bathrooms: 1,
                  sqft: 950,
                },
              ].map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Call to Action */}
      <section className="bg-[#0d263b] text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Find Your Dream Home Today</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Browse thousands of properties, connect with agents, and find the perfect place to call home.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/discover">
            <Button className="bg-[#0061e0] hover:bg-[#0061e0]/90 w-full sm:w-auto">Browse Properties</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
              Contact an Agent
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}

