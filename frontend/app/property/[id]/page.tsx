"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/properties/${id}`);
        if (!res.ok) throw new Error("Property not found");
        const data = await res.json();
        setProperty(data);
      } catch (err) {
        setError("Error fetching property");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error || !property) return <p className="text-red-500">{error || "Property not found"}</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
      <img src={property.image_url} alt={property.title} className="w-full h-96 object-cover mb-4" />
      <p><strong>Location:</strong> {property.location}</p>
      <p><strong>Town:</strong> {property.town}</p>
      <p><strong>Type:</strong> {property.type}</p>
      <p><strong>Price:</strong> ${property.price}</p>
      <p><strong>Latitude:</strong> {property.latitude}</p>
      <p><strong>Longitude:</strong> {property.longitude}</p>
      <p className="mt-4">{property.description}</p>
    </div>
  );
}
