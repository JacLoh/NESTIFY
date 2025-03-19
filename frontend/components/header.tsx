import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 py-3 shadow-sm">
      <Link href="/" className="flex items-center">
        <Image src="/placeholder.svg?height=24&width=24" alt="Logo" width={24} height={24} className="mr-2" />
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
        <Link href ="/review" className="text-sm font-medium hover:text-primary">
          Reviews
        </Link>

      </nav>
      <div className="flex items-center">
        <span className="bg-[#fb9559] text-white text-xs px-2 py-0.5 rounded mr-4">BETA</span>
        <Link href="/login">
          <Button variant="ghost" size="sm">
            My Account
          </Button>
        </Link>
      </div>
    </header>
  )
}

