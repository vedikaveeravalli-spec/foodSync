"use client"

import { useState } from "react"
import { Search, MapPin, Menu, X, User, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface NavbarProps {
  selectedCity: string
  onCityChange: (city: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  cities: string[]
}

export function Navbar({ selectedCity, onCityChange, searchQuery, onSearchChange, cities }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-xl">🍽️</span>
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block">Smart Food Finder</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 flex-1 max-w-2xl mx-8">
            {/* City Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-muted transition-colors"
              >
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-medium text-foreground">{selectedCity}</span>
                <svg
                  className={cn(
                    "w-4 h-4 transition-transform text-muted-foreground",
                    isCityDropdownOpen && "rotate-180",
                  )}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isCityDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-xl shadow-lg border border-border overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        onCityChange(city)
                        setIsCityDropdownOpen(false)
                      }}
                      className={cn(
                        "w-full px-4 py-3 text-left hover:bg-muted transition-colors",
                        selectedCity === city && "bg-primary/10 text-primary font-medium",
                      )}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for restaurants, cuisines..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 h-12 rounded-full bg-secondary border-0 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </Button>
            <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search restaurants..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 h-12 rounded-full bg-secondary border-0"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-4 space-y-4">
            {/* City Selector Mobile */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Select City</p>
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      onCityChange(city)
                      setIsMobileMenuOpen(false)
                    }}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm transition-colors",
                      selectedCity === city
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary hover:bg-muted text-foreground",
                    )}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1 rounded-full bg-transparent">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <Button className="flex-1 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Cart (2)
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
