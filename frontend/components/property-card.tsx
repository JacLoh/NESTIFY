"use client";

import Link from "next/link";

interface PropertyCardProps {
  id: number;
  title: string;
  location: string;
  town: string;
  price: number;
  image_url: string;
  type: string;
}


export default function PropertyCard({
  id,
  title,
  location,
  town,
  price,
  image_url,
  type,
}: PropertyCardProps) {
    // Format price with commas
    const formattedPrice = new Intl.NumberFormat("en-US", {
      currency: "SGD",
    }).format(price);
  return (
    <div className="border rounded-lg overflow-hidden shadow-md bg-white">
      <img src={image_url} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-1">{title}</h2>
        <p className="text-sm text-gray-500 mb-1">{location}, {town}</p>
        <p className="text-sm text-gray-500 mb-1">Type: {type}</p>
        <p className="text-lg font-bold text-blue-600">${formattedPrice}</p>
        <Link href={`/property/${id}`} className="inline-block mt-3 text-sm text-blue-600 hover:underline">
          View Details
        </Link>
      </div>
    </div>
  );
}
