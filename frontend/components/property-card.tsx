import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PropertyCardProps {
  id: string | number
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  sqft: number
  imageUrl?: string
}

export default function PropertyCard({
  id,
  title,
  location,
  price,
  bedrooms,
  bathrooms,
  sqft,
  imageUrl = "/placeholder.svg?height=160&width=280",
}: PropertyCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative h-40">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={title}
          width={280}
          height={160}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="text-[#0d263b] font-medium mb-1 truncate">{title}</div>
        <div className="flex items-center text-[#7c8893] text-sm mb-2">
          <MapPin size={14} className="mr-1" />
          <span className="truncate">{location}</span>
        </div>
        <div className="flex justify-between items-center mb-3">
          <div className="text-[#f6363a] font-semibold">${price.toLocaleString()}</div>
        </div>
        <div className="flex justify-between text-xs text-[#7c8893] mb-3">
          <div>{bedrooms} Beds</div>
          <div>{bathrooms} Baths</div>
          <div>{sqft} Sq Ft</div>
        </div>
        <div className="flex justify-between items-center">
          <Link href={`/property/${id}`}>
            <Button size="sm" variant="outline" className="text-xs">
              View
            </Button>
          </Link>
          <Link href={`/interested/${id}`}>
            <Button size="sm" className="bg-[#0061e0] hover:bg-[#0061e0]/90 text-xs">
              I'm Interested
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

