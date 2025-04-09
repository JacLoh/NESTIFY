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
}

interface Property extends PropertyInput {
  id: number;
}

export default function AdminPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [form, setForm] = useState<PropertyInput>({
    title: "",
    location: "",
    price: 0,
    description: "",
    imageUrl: "",
    type: "",
    latitude: 0,
    longitude: 0,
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
      const imageFormData = new FormData();
      imageFormData.append("file", imageFile);

      const uploadRes = await axios.post("/upload", imageFormData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const imageUrl = uploadRes.data.url;

      await axios.post("/properties", { ...form, imageUrl });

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
      });
      setImageFile(null);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add property");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this property? This action cannot be undone.");
    if (!confirmed) return;

    try {
      await axios.delete(`/properties/${id}`);
      await loadProperties();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete property");
    }
  };

  const handleEdit = (id: number) => {
    router.push(`/admin/edit/${id}`);
  };

  if (role !== "admin") return <p>Loading...</p>;

  // Filtered list based on search
  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-[#0d263b]">Admin Dashboard</h1>

      {error && <p className="mb-4 text-red-500">{error}</p>}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-white p-6 rounded-lg shadow">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          name="price"
          value={form.price || ""}
          onChange={handleChange}
          placeholder="Price"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="text"
          name="type"
          value={form.type}
          onChange={handleChange}
          placeholder="Type"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          name="latitude"
          value={form.latitude || ""}
          onChange={handleChange}
          placeholder="Latitude"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          name="longitude"
          value={form.longitude || ""}
          onChange={handleChange}
          placeholder="Longitude"
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          required
          className="p-3 border border-gray-300 rounded-lg md:col-span-2"
        />
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg shadow cursor-pointer hover:bg-blue-100 transition">
              📷 Choose File
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setImageFile(file);
                }}
                required
              />
            </label>
            <span className="text-sm text-gray-600">
              {imageFile ? imageFile.name : "No file selected"}
            </span>
          </div>
        </div>
        <button
          type="submit"
          className="col-span-full bg-[#fb9559] hover:bg-[#e97d42] text-white py-3 rounded-lg transition"
        >
          ➕ Add Property
        </button>
      </form>

     

      {/* Property List */}
      <h2 className="text-2xl font-semibold mb-4 text-[#0d263b]">Current Properties</h2>
                 {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title or location..."
          className="w-full p-3 border border-gray-300 rounded-lg"
        />
      </div>
      <ul className="space-y-4">
        {filteredProperties.map((p) => (
          <li
            key={p.id}
            className="border p-4 rounded-lg shadow-sm flex justify-between items-center bg-gray-50 hover:shadow-md transition"
          >
            <div>
              <p className="font-bold text-lg">{p.title}</p>
              <p className="text-gray-600">{p.location} | {p.type} | ${p.price.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Lat: {p.latitude}, Long: {p.longitude}</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => handleEdit(p.id)}
                className="text-blue-500 hover:text-blue-700 transition p-1 rounded hover:bg-blue-50"
                title="Edit Property"
              >
                <Edit2 size={20} />
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="text-red-500 hover:text-red-700 transition p-1 rounded hover:bg-red-50"
                title="Delete Property"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
