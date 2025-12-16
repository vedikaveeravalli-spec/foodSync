"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { MenuModal } from "@/components/menu-modal"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"
import { cities, cuisineTypes, restaurants, type Restaurant } from "@/lib/data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      // City filter
      const cityMatch = selectedCity === "All Cities" || restaurant.city === selectedCity

      // Cuisine filter
      const cuisineMatch = selectedCuisine === "All" || restaurant.cuisineType.includes(selectedCuisine)

      // Search filter
      const searchMatch =
        searchQuery === "" ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisineType.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        restaurant.menu.some((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

      return cityMatch && cuisineMatch && searchMatch
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  const handleViewMenu = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant)
    setIsMenuOpen(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cities={cities}
      />

      <HeroSection />

      <CuisineFilter cuisines={cuisineTypes} selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />

      <RestaurantGrid restaurants={filteredRestaurants} onViewMenu={handleViewMenu} />

      <MenuModal restaurant={selectedRestaurant} isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <Footer />

      <Chatbot />
    </main>
  )
}
