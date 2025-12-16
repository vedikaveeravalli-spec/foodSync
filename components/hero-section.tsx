"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-muted py-16 lg:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Recommendations</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Discover Your Next <span className="text-primary">Favorite Meal</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg text-pretty">
              Explore thousands of restaurants, cuisines, and dishes tailored to your taste. Smart Food Finder makes
              every meal an adventure.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground group"
              >
                Explore Restaurants
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-border hover:bg-muted bg-transparent"
              >
                How It Works
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">5000+</p>
                <p className="text-sm text-muted-foreground">Restaurants</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">500K+</p>
                <p className="text-sm text-muted-foreground">Happy Users</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Cuisines</p>
              </div>
            </div>
          </div>

          {/* Right Content - Food Images */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px]">
              {/* Main Image */}
              <div className="absolute top-0 right-0 w-72 h-72 rounded-3xl overflow-hidden shadow-2xl animate-float">
                <img
                  src="/placeholder.svg?height=300&width=300"
                  alt="Gourmet burger"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Secondary Image */}
              <div
                className="absolute bottom-0 left-0 w-56 h-56 rounded-3xl overflow-hidden shadow-xl animate-float"
                style={{ animationDelay: "1s" }}
              >
                <img
                  src="/placeholder.svg?height=250&width=250"
                  alt="Indian thali"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Card */}
              <div
                className="absolute bottom-20 right-10 bg-card p-4 rounded-2xl shadow-lg animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img src="/placeholder.svg?height=50&width=50" alt="Pizza" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Order Placed!</p>
                    <p className="text-sm text-muted-foreground">Arriving in 25 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
