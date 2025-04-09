"use client"
import { useState } from "react";
import axios from "../lib/axiosInstance";
import { useRouter } from "next/navigation";
import "@/styles/auth.css";
import {FiEye,FiEyeOff}from "react-icons/fi";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const isStrongPassword = (password: string) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStrongPassword(newPassword)) {
      setError("Password must be strong (min 8 chars, upper/lower, digit, special char)");
      return;
    }

    try{
        await axios.post("/auth/resetpw",{email,newPassword});
        setMessage("Password reset successfully! Redirecting to login...");
        setTimeout(()=>router.push("/login"),2000);
    }catch (err:any){
        setError(err.response?.data?.message||"Error resetting password");
    }
  };

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="password-input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              cursor: "pointer",
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        {newPassword && !isStrongPassword(newPassword) && (
          <p className="auth-error">Password is not strong enough</p>
        )}
        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}
        <button type="submit">Reset Password</button>
      </form>
      <p className="auth-forgot-password">
        <a href="/login">Back to Login</a>
      </p>
    </div>
  );
}