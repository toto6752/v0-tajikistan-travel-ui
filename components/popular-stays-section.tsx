"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { properties } from "@/lib/properties"

function PropertyCard({ property }: { property: (typeof properties)[0] }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImage((prev) => (prev + 1) % property.images.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length)
  }

  return (
    <Link href={`/property/${property.id}`} className="group block">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={property.images[currentImage]}
          alt={property.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Guest Favorite Badge */}
        {property.host === "Superhost" && (
          <div className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-foreground shadow-sm">
            Guest favorite
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className="absolute right-3 top-3 rounded-full p-1.5 transition-transform hover:scale-110"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={cn(
              "h-6 w-6 drop-shadow-md transition-colors",
              isFavorite
                ? "fill-primary text-primary"
                : "fill-black/40 text-white stroke-2"
            )}
          />
        </button>

        {/* Image Navigation */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 opacity-0 shadow-md transition-all hover:bg-white group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 opacity-0 shadow-md transition-all hover:bg-white group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </>
        )}

        {/* Image Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
            {property.images.map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-all",
                  idx === currentImage ? "bg-white" : "bg-white/50"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-medium text-foreground">
            {property.location}, Tajikistan
          </h3>
          <div className="flex shrink-0 items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
            <span className="text-sm text-foreground">{property.rating.toFixed(2)}</span>
          </div>
        </div>
        <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">
          {property.name}
        </p>
        <p className="mt-1.5">
          <span className="font-semibold text-foreground">${property.price}</span>
          <span className="text-muted-foreground"> night</span>
        </p>
      </div>
    </Link>
  )
}

export function PopularStaysSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Popular stays
          </h2>
        </div>

        <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            className="rounded-lg border-foreground/20 px-8 font-medium text-foreground transition-all hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Show all stays
          </Button>
        </div>
      </div>
    </section>
  )
}
