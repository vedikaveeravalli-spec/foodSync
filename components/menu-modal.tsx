"use client"

import { X, Star, Clock, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import type { Restaurant, MenuItem } from "@/lib/data"

interface MenuModalProps {
  restaurant: Restaurant | null
  isOpen: boolean
  onClose: () => void
}

export function MenuModal({ restaurant, isOpen, onClose }: MenuModalProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  if (!isOpen || !restaurant) return null

  const updateQuantity = (itemId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta),
    }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card w-full max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-300">
        {/* Header Image */}
        <div className="relative h-48 sm:h-56">
          <img
            src={restaurant.image || "/placeholder.svg"}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          {/* Restaurant Info */}
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl font-bold text-foreground mb-2">{restaurant.name}</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 rounded-lg">
                <Star className="w-4 h-4 fill-green-600 text-green-600" />
                <span className="font-semibold text-green-700">{restaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <span className="text-muted-foreground">{restaurant.priceRange}</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          <h3 className="text-lg font-semibold text-foreground mb-4">Menu</h3>

          <div className="space-y-4">
            {restaurant.menu.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                quantity={quantities[item.id] || 0}
                onUpdateQuantity={(delta) => updateQuantity(item.id, delta)}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/50">
          <Button className="w-full rounded-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Add to Cart • ₹
            {Object.entries(quantities).reduce((total, [itemId, qty]) => {
              const item = restaurant.menu.find((m) => m.id === itemId)
              return total + (item?.price || 0) * qty
            }, 0)}
          </Button>
        </div>
      </div>
    </div>
  )
}

function MenuItemCard({
  item,
  quantity,
  onUpdateQuantity,
}: {
  item: MenuItem
  quantity: number
  onUpdateQuantity: (delta: number) => void
}) {
  return (
    <div className="flex gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <div
            className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
              item.isVeg ? "border-green-600" : "border-red-600"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
          </div>
          {item.isBestseller && (
            <Badge className="bg-accent/20 text-accent-foreground border-0 text-xs">⭐ Bestseller</Badge>
          )}
        </div>

        <h4 className="font-medium text-foreground mb-1">{item.name}</h4>
        <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
        <p className="font-semibold text-foreground">₹{item.price}</p>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 rounded-xl overflow-hidden">
          <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
        </div>

        {quantity === 0 ? (
          <Button
            size="sm"
            variant="outline"
            className="w-20 rounded-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            onClick={() => onUpdateQuantity(1)}
          >
            Add
          </Button>
        ) : (
          <div className="flex items-center gap-2 bg-primary rounded-lg px-2 py-1">
            <button
              onClick={() => onUpdateQuantity(-1)}
              className="w-6 h-6 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 rounded"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-4 text-center font-semibold text-primary-foreground">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(1)}
              className="w-6 h-6 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 rounded"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
