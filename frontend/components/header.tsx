"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { User, LogOut, Bookmark, Star, Calculator, BookOpen } from "lucide-react";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [mounted, setMounted] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setUserId(localStorage.getItem("userId"));
      setRole(localStorage.getItem("role"));
      setMounted(true);
    }
  }, [pathname]);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target as Node)) {
        setShowAccountDropdown(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUserId(null);
    setRole(null);
    router.push("/login");
  };

  if (!mounted) return null; 

  return (
    <header className="sticky top-0 z-[60] bg-white px-4 py-3 shadow-sm flex items-center justify-between">
      <Link href="/" className="flex items-center">
        <Image
          src="/nestify_logo.png"
          alt="Logo"
          width={120}
          height={120}
          className="mr-2"
        />
      </Link>

      <nav className="hidden md:flex items-center space-x-6">
        <Link href="/" className="text-sm font-medium hover:text-primary">Home</Link>
        <Link href="/discover" className="text-sm font-medium hover:text-primary">Properties</Link>
        <Link href="/explore" className="text-sm font-medium hover:text-primary">Estates</Link>
        <Link href="/blog" className="text-sm font-medium hover:text-primary">Blog</Link>
      </nav>

      <div className="relative flex items-center">
        {/* Admin button */}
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

        {/* Login / Register / My Account */}
        {!userId ? (
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLoginDropdown((prev) => !prev)}
            >
              My Account ▾
            </Button>
            {showLoginDropdown && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow p-2 z-50 flex flex-col space-y-1">
                <Link href="/login" className="text-sm hover:underline">Login</Link>
                <Link href="/register" className="text-sm hover:underline">Register</Link>
              </div>
            )}
          </div>
        ) : (
          <div className="relative" ref={accountDropdownRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAccountDropdown((prev) => !prev)}
              className="flex items-center"
            >
              <User className="h-4 w-4 mr-1" />
              My Account ▾
            </Button>
            {showAccountDropdown && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow p-2 z-50 w-48">
                <div className="flex flex-col space-y-2">
                  <Link 
                    href="/bookmarked" 
                    className="text-sm hover:bg-gray-100 p-2 rounded flex items-center"
                    onClick={() => setShowAccountDropdown(false)}
                  >
                    <Bookmark className="h-4 w-4 mr-2" />
                    My Bookmarks
                  </Link>
                  <Link 
                    href="/my-blogs" 
                    className="text-sm hover:bg-gray-100 p-2 rounded flex items-center"
                    onClick={() => setShowAccountDropdown(false)}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    My Blogs
                  </Link>
                  <Link 
                    href="/finance" 
                    className="text-sm hover:bg-gray-100 p-2 rounded flex items-center"
                    onClick={() => setShowAccountDropdown(false)}
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Finance History
                  </Link>
                  {/* Add "Change Password" link */}
                  <Link
                    href="/changepw"
                    className="text-sm hover:bg-gray-100 p-2 rounded flex items-center"
                    onClick={() => setShowAccountDropdown(false)}
                  >
                    <Star className="h-4 w-4 mr-2" /> {/* You can choose another icon */}
                    Change Password
                  </Link>
                  <hr className="my-1" />
                  <button 
                    onClick={() => {
                      handleLogout();
                      setShowAccountDropdown(false);
                    }}
                    className="text-sm hover:bg-gray-100 p-2 rounded text-left flex items-center text-red-600"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
