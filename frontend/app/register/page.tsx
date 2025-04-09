"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "../lib/axiosInstance";
import "@/styles/auth.css"; 
import {FiEye,FiEyeOff}from "react-icons/fi";

export default function RegisterPage() {
  const router = useRouter();
  
  // Form state
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const[showPassword,setShowPassword]=useState(false);

  const isStrongPassword = (password: string) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(password);
  };

  const getPasswordStrengthMessage = (password: string) => {
    if (password.length < 8) return "Password must be at least 8 characters long.";
    if (!/[a-z]/.test(password)) return "Add at least one lowercase letter.";
    if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter.";
    if (!/\d/.test(password)) return "Add at least one number.";
    if (!/[\W_]/.test(password)) return "Add at least one special character.";
    return "";
  };

  // Handle form input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStrongPassword(form.password)) {
      setError(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return;
    }
    try {
      // 
      await axios.post("/auth/register", form);
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Registration failed");
    }
  };



  return (
    <div className="auth-container">
      <h2>Register</h2>
      {error && <p className="auth-error">{error}</p>}
      <form onSubmit={handleRegister} className="auth-form">

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <div className="password-input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="toggle-password-icon"
            style={{ cursor: "pointer", position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)" }}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        {/* Show live feedback */}
        {form.password && (
          <p style={{ color: isStrongPassword(form.password) ? "green" : "red" }}>
            {getPasswordStrengthMessage(form.password) || "Password is strong!"}
          </p>
        )}

        <button type="submit" disabled={!isStrongPassword(form.password)}>
          Register
        </button>
      </form>
    </div>
  );
}
