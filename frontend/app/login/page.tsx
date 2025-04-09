"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "../lib/axiosInstance";
import "@/styles/auth.css";
import {FiEye,FiEyeOff}from "react-icons/fi";

type LoginResponse = {
  token: string;
  role: "admin" | "user";
  userId: string;
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post<LoginResponse>("/auth/login", { email, password });
      const { token, role, userId } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("userId", userId);
      setTimeout(() => {
        window.location.href = role === "admin" ? "/admin" : "/";
      }, 100);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      {error && <p className="auth-error">{error}</p>}
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

        <button type="submit">Login</button>
      </form>
      <p className="auth-forgot-password">
        <a href="/resetpw">Forgot Password?</a>
      </p>
    </div>
  );
}
