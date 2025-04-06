"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Blog } from "@/types/Blog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bookmark, BookmarkCheck, ArrowLeft, Calendar, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    const fetchBlog = async () => {
      try {
        setLoading(true);
        // In a real app, you would fetch from your API
        // const response = await fetch(`http://localhost:5000/api/blogs/${params.id}`);
        // if (!response.ok) throw new Error("Failed to fetch blog");
        // const data = await response.json();
        // setBlog(data);
        
        // For now, let's use mock data
        const mockBlogs: Blog[] = [
          {
            id: 1,
            title: "Finding Your Dream Home",
            type: "Housing Tips",
            description: "Tips and tricks for first-time home buyers looking to find their perfect property in Singapore's competitive market.\n\nBuying a home is one of the biggest financial decisions you'll ever make, especially in Singapore's competitive property market. Here are some essential tips to help you find your dream home:\n\n## 1. Know Your Budget\n\nBefore you start house hunting, it's crucial to have a clear understanding of your budget. Consider not just the purchase price, but also additional costs like:\n\n- Stamp duty\n- Legal fees\n- Renovation costs\n- Maintenance fees\n\n## 2. Research Different Neighborhoods\n\nEach neighborhood in Singapore has its own character and amenities. Consider factors like:\n\n- Proximity to your workplace\n- Access to public transportation\n- Nearby schools and educational institutions\n- Shopping centers and markets\n- Parks and recreational facilities\n\n## 3. Understand the Different Property Types\n\nSingapore offers various housing options, each with its own advantages:\n\n- HDB flats: More affordable, with various grants available for eligible buyers\n- Condominiums: Offer facilities like swimming pools and gyms\n- Landed properties: More space but higher price point\n\n## 4. Check for Grants and Subsidies\n\nFirst-time homebuyers in Singapore may be eligible for various grants and subsidies, such as:\n\n- CPF Housing Grant\n- Enhanced CPF Housing Grant\n- Proximity Housing Grant\n\n## 5. Work with a Reliable Agent\n\nA good property agent can help you navigate the complex process of buying a home. They can provide valuable insights on property values, negotiate on your behalf, and handle paperwork.\n\nRemember, finding your dream home takes time. Don't rush the process, and make sure to view multiple properties before making a decision.",
            image_url: "/placeholder.jpg",
            user_id: 1,
            created_at: new Date().toISOString(),
            author_name: "Jane Doe"
          },
          {
            id: 2,
            title: "Understanding HDB Grants",
            type: "Finance",
            description: "A comprehensive guide to all the HDB grants available for first-time buyers and how to apply for them.\n\nNavigating the various HDB grants available to Singaporeans can be confusing. This guide aims to simplify the process and help you understand what you might be eligible for.\n\n## CPF Housing Grant\n\nThe CPF Housing Grant is available to eligible first-timer families buying resale flats. The amount depends on the flat type:\n\n- For families buying 4-room or smaller flats: Up to $50,000\n- For families buying 5-room or larger flats: Up to $40,000\n\n## Enhanced CPF Housing Grant (EHG)\n\nThe EHG helps lower- to middle-income households. The grant amount depends on your household income, with a maximum of $80,000 for families with a monthly household income of $9,000 or less.\n\n## Proximity Housing Grant (PHG)\n\nThe PHG encourages families to live closer to their parents or children for mutual care and support:\n\n- $20,000 for families buying a resale flat to live near their parents/children\n- $30,000 for families buying a resale flat to live with their parents/children\n\n## Eligibility Criteria\n\nWhile each grant has specific eligibility criteria, some common requirements include:\n\n- Singapore Citizenship\n- First-time applicant status\n- Income ceiling requirements\n- Remaining lease requirements for the property\n\n## How to Apply\n\nMost grants can be applied for during the HDB flat application process. You'll need to provide supporting documents such as:\n\n- Identity documents\n- Income statements\n- Marriage certificate (for couples)\n- Parents' address proof (for PHG)\n\nRemember to check the HDB website for the most up-to-date information on grant amounts and eligibility criteria.",
            image_url: "/placeholder.jpg",
            user_id: 2,
            created_at: new Date().toISOString(),
            author_name: "John Smith"
          },
          {
            id: 3,
            title: "Renovating on a Budget",
            type: "Home Improvement",
            description: "Learn how to transform your new home without breaking the bank with these cost-effective renovation ideas.\n\nRenovating your home doesn't have to cost a fortune. With some creativity and smart planning, you can achieve a stylish look without breaking the bank. Here are some budget-friendly renovation ideas:\n\n## 1. Paint Instead of Replace\n\nA fresh coat of paint can completely transform a space at a fraction of the cost of replacement:\n\n- Repaint walls instead of installing wallpaper\n- Update kitchen cabinets with paint instead of replacing them\n- Refresh bathroom tiles with tile paint\n\n## 2. Focus on High-Impact Areas\n\nAllocate your budget to areas that will make the biggest difference:\n\n- Kitchen: Often considered the heart of the home\n- Living room: Where you spend most of your time\n- Bathroom: Small changes can make a big difference\n\n## 3. DIY Where Possible\n\nTaking on some tasks yourself can save on labor costs:\n\n- Painting walls and cabinets\n- Installing simple fixtures like towel racks or curtain rods\n- Basic landscaping and gardening\n\n## 4. Shop Smart\n\nLook for deals and alternatives to high-end materials:\n\n- Wait for sales at home improvement stores\n- Consider second-hand or vintage furniture\n- Look for lookalike materials (e.g., laminate flooring instead of hardwood)\n\n## 5. Reuse and Repurpose\n\nBefore throwing things away, consider if they can be repurposed:\n\n- Refinish existing furniture\n- Repurpose old items for new uses\n- Upcycle materials from other parts of your renovation\n\n## 6. Phase Your Renovation\n\nYou don't have to do everything at once:\n\n- Prioritize essential renovations\n- Create a long-term plan for future updates\n- Save for specific projects over time\n\nRemember, a successful renovation is about creating a space you love, not about how much you spend. With careful planning and creativity, you can achieve amazing results on a limited budget.",
            image_url: "/placeholder.jpg",
            user_id: 3,
            created_at: new Date().toISOString(),
            author_name: "Alex Wong"
          }
        ];
        
        const blogId = parseInt(params.id);
        const foundBlog = mockBlogs.find(blog => blog.id === blogId);
        
        if (foundBlog) {
          setBlog(foundBlog);
        } else {
          setError("Blog not found");
        }
        
        // Check if blog is bookmarked
        const bookmarkedBlogIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
        setIsBookmarked(bookmarkedBlogIds.includes(blogId));
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("Failed to load blog. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.id, router]);

  const handleBookmarkToggle = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    const blogId = parseInt(params.id);

    if (!token || !userId) {
      router.push("/login");
      return;
    }

    try {
      if (isBookmarked) {
        // In a real app, you would call your API
        // await fetch(`http://localhost:5000/api/blog-bookmarks/${userId}/${blogId}`, {
        //   method: "DELETE",
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //   },
        // });

        // Update localStorage
        const bookmarkedBlogIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
        localStorage.setItem(
          "bookmarkedBlogs", 
          JSON.stringify(bookmarkedBlogIds.filter((id: number) => id !== blogId))
        );
      } else {
        // In a real app, you would call your API
        // await fetch("http://localhost:5000/api/blog-bookmarks", {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json",
        //     Authorization: `Bearer ${token}`,
        //   },
        //   body: JSON.stringify({ userId, blogId }),
        // });

        // Update localStorage
        const bookmarkedBlogIds = JSON.parse(localStorage.getItem("bookmarkedBlogs") || "[]");
        localStorage.setItem("bookmarkedBlogs", JSON.stringify([...bookmarkedBlogIds, blogId]));
      }
      
      // Toggle bookmark state
      setIsBookmarked(!isBookmarked);
    } catch (err) {
      console.error("Error toggling bookmark:", err);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12 bg-red-50 rounded-lg border border-red-200">
          <h3 className="text-xl font-medium text-red-700 mb-2">Error</h3>
          <p className="text-red-500 mb-4">{error || "Blog not found"}</p>
          <Link href="/blog">
            <Button variant="outline">Back to Blogs</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Function to convert newlines to paragraphs and handle markdown-like formatting
  const formatDescription = (text: string) => {
    // Split by double newlines to get paragraphs
    const paragraphs = text.split('\n\n');
    
    return paragraphs.map((paragraph, index) => {
      // Handle headers (## Header)
      if (paragraph.startsWith('## ')) {
        return (
          <h2 key={index} className="text-xl font-bold mt-6 mb-3">
            {paragraph.substring(3)}
          </h2>
        );
      }
      
      // Handle lists (- Item)
      if (paragraph.includes('\n- ')) {
        const [listTitle, ...items] = paragraph.split('\n- ');
        return (
          <div key={index} className="my-4">
            <p className="mb-2">{listTitle}</p>
            <ul className="list-disc pl-6 space-y-1">
              {items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          </div>
        );
      }
      
      // Regular paragraph
      return (
        <p key={index} className="mb-4">
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/blog" className="flex items-center text-blue-600 hover:text-blue-800">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Blogs
        </Link>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBookmarkToggle}
          className="flex items-center gap-1"
        >
          {isBookmarked ? (
            <>
              <BookmarkCheck className="h-5 w-5 text-blue-600" />
              <span className="text-blue-600">Bookmarked</span>
            </>
          ) : (
            <>
              <Bookmark className="h-5 w-5" />
              <span>Bookmark</span>
            </>
          )}
        </Button>
      </div>

      <Card className="overflow-hidden bg-white shadow-md">
        <div className="relative h-64 md:h-96 w-full">
          <Image
            src={blog.image_url || "/placeholder.jpg"}
            alt={blog.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">
              {blog.type}
            </span>
          </div>
        </div>
        
        <CardContent className="p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{blog.title}</h1>
          
          <div className="flex items-center text-gray-500 text-sm mb-6">
            <div className="flex items-center mr-4">
              <User className="h-4 w-4 mr-1" />
              <span>{blog.author_name || "Anonymous"}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{new Date(blog.created_at).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="prose max-w-none">
            {formatDescription(blog.description)}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
