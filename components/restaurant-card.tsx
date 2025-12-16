"use client"

import { Star, Clock, Bookmark, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
  onViewMenu: (restaurant: Restaurant) => void
}

export function RestaurantCard({ restaurant, onViewMenu }: RestaurantCardProps) {
  return (
    <div
      className={cn(
        "group bg-card rounded-2xl overflow-hidden border border-border",
        "hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
        "transition-all duration-300 cursor-pointer",
      )}
      onClick={() => onViewMenu(restaurant)}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Promoted Badge */}
        {restaurant.promoted && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground border-0">Promoted</Badge>
        )}

        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
          }}
          className="absolute top-3 right-3 w-9 h-9 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors"
        >
          <Bookmark className="w-4 h-4 text-foreground" />
        </button>

        {/* Delivery Time */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1.5 bg-card/90 backdrop-blur-sm rounded-full">
          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{restaurant.deliveryTime}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 px-2.5 py-1 bg-green-500/10 rounded-lg">
            <Star className="w-3.5 h-3.5 fill-green-600 text-green-600" />
            <span className="text-sm font-semibold text-green-700">{restaurant.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{restaurant.cuisineType.join(", ")}</p>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {restaurant.priceRange} • {restaurant.city}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-medium"
            onClick={(e) => {
              e.stopPropagation()
              onViewMenu(restaurant)
            }}
          >
            View Menu
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}
