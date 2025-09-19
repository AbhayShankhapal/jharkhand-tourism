// ...existing code...
import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Button } from "./ui/button"
import { Menu, X, MapPin, Calendar, ShoppingBag, MessageCircle, BarChart3 } from "lucide-react"
import { FloatingChatbot } from "./floating-chatbot"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home", icon: null },
    { href: "/itinerary", label: "Plan Journey", icon: MapPin },
    { href: "/map", label: "Explore Map", icon: MapPin },
    { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
    { href: "/festivals", label: "Festivals", icon: Calendar },
    { href: "/chatbot", label: "AI Guide", icon: MessageCircle },
    { href: "/admin", label: "Dashboard", icon: BarChart3 },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glassmorphism-solid border-b border-white/20 shadow-lg" : "glassmorphism border-b border-white/20"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 tribal-gradient rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <span className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                Jharkhand
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center space-x-1 text-foreground/80 hover:text-primary transition-all duration-300 relative group py-2 px-3 rounded-lg hover:bg-primary/10 ${scrolled ? "hover:scale-105" : ""}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                  {item.icon && (
                    <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  )}
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:scale-110 transition-transform duration-300"
              >
                <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </div>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-sm rounded-lg mt-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 text-foreground/80 hover:text-primary hover:bg-primary/10 rounded-md transition-all duration-300 hover:translate-x-2 transform`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon && <item.icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <FloatingChatbot />
    </>
  )
}
// ...existing code...