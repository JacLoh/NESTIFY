"use client";
import "@/styles/header.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    // Always check if user is logged in when route changes
    const storedUserId = localStorage.getItem("userId");
    const storedRole = localStorage.getItem("role");
    const storedToken = localStorage.getItem("token");

    // Only allow setting role if token is present
    if (storedUserId && storedRole && storedToken) {
      setUserId(storedUserId);
      setRole(storedRole);
    } else {
      setUserId(null);
      setRole(null);
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    setUserId(null);
    setRole(null);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 py-3 shadow-sm">
      <Link href="/" className="flex items-center">
        <Image
          src="/placeholder.svg?height=24&width=24"
          alt="Logo"
          width={24}
          height={24}
          className="mr-2"
        />
        <span className="text-[#0d263b] font-semibold">PropertyFinder</span>
      </Link>

      <nav className="hidden md:flex items-center space-x-6">
        <Link href="/" className="text-sm font-medium hover:text-primary">
          Home
        </Link>
        <Link href="/discover" className="text-sm font-medium hover:text-primary">
          Properties
        </Link>
        <Link href="/explore" className="text-sm font-medium hover:text-primary">
          Estates
        </Link>
        <Link href="/bookmarked" className="text-sm font-medium hover:text-primary">
          Bookmarks
        </Link>
        <Link href="/contact" className="text-sm font-medium hover:text-primary">
          Contact Us
        </Link>
        <Link href="/review" className="text-sm font-medium hover:text-primary">
          Reviews
        </Link>
      </nav>

      <div className="relative flex items-center">
        <span className="bg-[#fb9559] text-white text-xs px-2 py-0.5 rounded mr-4">
          BETA
        </span>

        {/* 👑 Show Admin button only if logged in AND role === 'admin' */}
        {userId && role === "admin" && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/admin")}
            className="mr-2"
          >
            Admin
          </Button>
        )}

        {!userId ? (
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDropdown((prev) => !prev)}
            >
              My Account ▾
            </Button>
            {showDropdown && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow p-2 z-50 flex flex-col space-y-1">
                <Link href="/login" className="text-sm hover:underline">
                  Login
                </Link>
                <Link href="/register" className="text-sm hover:underline">
                  Register
                </Link>
              </div>
            )}
          </div>
        ) : (
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </div>
    </header>
  );
}
