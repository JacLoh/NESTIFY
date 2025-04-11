"use client";

import { Trash2, Edit2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "../lib/axiosInstance";

interface PropertyInput {
  title: string;
  location: string;
  price: number;
  description: string;
  imageUrl: string;
  type: string;
  latitude: number;
  longitude: number;
  agent_contact: string; 
}

interface Property extends PropertyInput {
  id: number;
}

export default function AdminPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [search, setSearch] = useState<string>("");
  const [role, setRole] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const [form, setForm] = useState<PropertyInput>({
    title: "",
    location: "",
    price: 0,
    description: "",
    imageUrl: "",
    type: "",
    latitude: 0,
    longitude: 0,
    agent_contact: "", 
  });
  

  useEffect(() => {
    const r = localStorage.getItem("role");
    if (r !== "admin") {
      router.push("/");
    } else {
      setRole("admin");
      loadProperties();
    }
  }, [router]);

  const loadProperties = async () => {
    const res = await axios.get<Property[]>("/properties");
    setProperties(res.data);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (["price", "latitude", "longitude"].includes(name)) {
      setForm({ ...form, [name]: value === "" ? 0 : parseFloat(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (
      !form.title ||
      !form.location ||
      !form.price ||
      !form.description ||
      !form.type ||
      !imageFile
    ) {
      setError("Please fill in all required fields and upload an image.");
      return;
    }
  
    try {
      const propertyFormData = new FormData();
      propertyFormData.append("title", form.title);
      propertyFormData.append("location", form.location);
      propertyFormData.append("price", form.price.toString());
      propertyFormData.append("description", form.description);
      propertyFormData.append("type", form.type);
      propertyFormData.append("latitude", form.latitude.toString());
      propertyFormData.append("longitude", form.longitude.toString());
      propertyFormData.append("image", imageFile); 
      propertyFormData.append("agent_contact", form.agent_contact); 

  
      await axios.post("/properties", propertyFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      await loadProperties();
      setForm({
        title: "",
        location: "",
        price: 0,
        description: "",
        imageUrl: "",
        type: "",
        latitude: 0,
        longitude: 0,
        agent_contact: "", // ✅ reset it
      });
      
      setImageFile(null);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add property");
    }
  };
  

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      try {
        await axios.delete(`/properties/${id}`);
        await loadProperties();
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to delete property");
      }
    }
  };

  const handleEdit = (id: number) => {
    router.push(`/admin/edit/${id}`);
  };

  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase())
  );

  if (role !== "admin") return <p>Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-[#0d263b]">Admin Dashboard</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      

      {/* Form */}
      <form onSubmit={handleSubmit} encType="multipart/form-data" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-white p-6 rounded-lg shadow">
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title" required className="p-3 border rounded-lg" />
        <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="Location" required className="p-3 border rounded-lg" />
        <input type="number" name="price" value={form.price || ""} onChange={handleChange} placeholder="Price" required className="p-3 border rounded-lg" />
        <input type="text" name="type" value={form.type} onChange={handleChange} placeholder="Type" required className="p-3 border rounded-lg" />
        <input type="number" name="latitude" value={form.latitude || ""} onChange={handleChange} placeholder="Latitude" required className="p-3 border rounded-lg" />
        <input type="number" name="longitude" value={form.longitude || ""} onChange={handleChange} placeholder="Longitude" required className="p-3 border rounded-lg" />
        <input
          type="text"
          name="agent_contact"
          value={form.agent_contact}
          onChange={handleChange}
          placeholder="Agent Contact"
          required
          className="p-3 border rounded-lg"
        />


        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" required className="p-3 border rounded-lg md:col-span-2" />

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Upload Image</label>
          <input type="file" name="image" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} required />
        </div>

        <button type="submit" className="col-span-full bg-[#fb9559] hover:bg-[#e97d42] text-white py-3 rounded-lg transition">
          ➕ Add Property
        </button>
      </form>

      {/* Properties List */}
      
      <h2 className="text-2xl font-semibold mb-4 text-[#0d263b]">Current Properties</h2>
      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg"
        />
      </div>
      <ul className="space-y-4">
        {filteredProperties.map((p) => (
          <li key={p.id} className="border p-4 rounded-lg shadow-sm flex justify-between items-center bg-gray-50 hover:shadow-md transition">
            <div>
              <p className="font-bold text-lg">{p.title}</p>
              <p className="text-gray-600">{p.location} | {p.type} | ${p.price}</p>
              <p className="text-xs text-gray-500">Lat: {p.latitude}, Long: {p.longitude}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => handleEdit(p.id)} className="text-blue-500 hover:text-blue-700 transition p-1 rounded hover:bg-blue-50" title="Edit Property">
                <Edit2 size={20} />
              </button>
              <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 transition p-1 rounded hover:bg-red-50" title="Delete Property">
                <Trash2 size={20} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
