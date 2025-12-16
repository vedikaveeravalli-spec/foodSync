"use client"

import { cn } from "@/lib/utils"

interface CuisineFilterProps {
  cuisines: string[]
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

const cuisineEmojis: Record<string, string> = {
  All: "🍽️",
  "North Indian": "🍛",
  "South Indian": "🥘",
  Chinese: "🥡",
  Italian: "🍕",
  Continental: "🍝",
  "Street Food": "🌮",
  Biryani: "🍚",
  "Fast Food": "🍔",
  Desserts: "🍰",
}

export function CuisineFilter({ cuisines, selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">What are you craving?</h2>

        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => onCuisineChange(cuisine)}
              className={cn(
                "flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all duration-300 flex-shrink-0",
                selectedCuisine === cuisine
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                  : "bg-card border border-border hover:border-primary/50 hover:bg-muted text-foreground",
              )}
            >
              <span className="text-lg">{cuisineEmojis[cuisine] || "🍽️"}</span>
              <span className="font-medium">{cuisine}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
