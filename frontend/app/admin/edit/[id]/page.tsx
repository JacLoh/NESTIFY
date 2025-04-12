"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "../../../lib/axiosInstance";

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  description: string;
  image_url: string;
  type: string;
  latitude: number;
  longitude: number;
  agent_contact: string;
}

export default function EditPropertyPage() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:5001";

  const getFullImageUrl = (imageUrl: string | undefined) => {
    if (!imageUrl) return "";
    return imageUrl.startsWith("http") ? imageUrl : `${baseUrl}${imageUrl}`;
  };

  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [error, setError] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axios.get<Property>(`/properties/${id}`);
        setProperty(res.data);
      } catch (err: any) {
        setError("Failed to load property");
        console.error(err);
      }
    };

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      router.push("/");
      return;
    }

    fetchProperty();
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (!property) return;

    if (["price", "latitude", "longitude"].includes(name)) {
      setProperty({ ...property, [name]: value === "" ? 0 : parseFloat(value) });
    } else {
      setProperty({ ...property, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;

    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("title", property.title);
      formData.append("location", property.location);
      formData.append("price", property.price.toString());
      formData.append("type", property.type);
      formData.append("latitude", property.latitude.toString());
      formData.append("longitude", property.longitude.toString());
      formData.append("description", property.description);
      formData.append("agent_contact", property.agent_contact);

      let finalImageFile = imageFile;

      if (!finalImageFile && property.image_url) {
        const response = await fetch(getFullImageUrl(property.image_url));
        if (!response.ok) throw new Error("Failed to fetch existing image from server");

        const blob = await response.blob();
        const filename = property.image_url.split("/").pop() || "fallback.jpg";
        finalImageFile = new File([blob], filename, { type: blob.type });
      }

      if (!finalImageFile) {
        throw new Error("No image file found or loaded.");
      }

      formData.append("image", finalImageFile);

      await axios.put(`/properties/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      router.push("/admin");
    } catch (err: any) {
      console.error("Update error:", err);
      setError(err.response?.data?.message || err.message || "Failed to update property");
      setSaving(false);
    }
  };

  if (!property) return <div className="p-8">Loading...</div>;
  console.log("property.imageUrl:", property?.image_url);
console.log("imageFile:", imageFile);
console.log("full URL:", getFullImageUrl(property?.image_url));
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#0d263b]">Edit Property</h1>
        <button
          onClick={() => router.push("/admin")}
          className="text-gray-600 hover:text-gray-800"
        >
          Back to Admin
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={property.title}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={property.location}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={property.price}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <input
              type="text"
              name="type"
              value={property.type}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
            <input
              type="number"
              name="latitude"
              value={property.latitude}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
            <input
              type="number"
              name="longitude"
              value={property.longitude}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Agent Contact</label>
            <input
              type="text"
              name="agent_contact"
              value={property.agent_contact}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            value={property.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg"
          />
        </div>

        {!imageFile && property.image_url && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Image</label>
            <img
              src={getFullImageUrl(property.image_url)}
              alt="Current Property"
              className="h-40 rounded object-cover border"
            />
          </div>
        )}

        {imageFile && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">New Image Preview</label>
            <img
              src={URL.createObjectURL(imageFile)}
              alt="New Preview"
              className="h-40 rounded object-cover border"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload New Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setImageFile(file);
            }}
            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"
          />
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => router.push("/admin")}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-[#fb9559] hover:bg-[#e97d42] text-white rounded-lg transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
