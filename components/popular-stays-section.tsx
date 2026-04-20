"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const properties = [
  {
    id: 1,
    name: "Serena Guesthouse with Garden",
    location: "Dushanbe",
    images: ["/images/property-1.jpg"],
    price: 58,
    rating: 4.89,
    reviews: 147,
    type: "Entire guesthouse",
    host: "Superhost",
  },
  {
    id: 2,
    name: "Authentic Pamiri Homestay",
    location: "Pamir",
    images: ["/images/property-2.jpg"],
    price: 32,
    rating: 4.96,
    reviews: 83,
    type: "Private room in homestay",
    host: "Superhost",
  },
  {
    id: 3,
    name: "Silk Road Boutique Suite",
    location: "Khujand",
    images: ["/images/property-3.jpg"],
    price: 95,
    rating: 4.78,
    reviews: 264,
    type: "Hotel room",
    host: null,
  },
  {
    id: 4,
    name: "Lakeside Yurt at Iskanderkul",
    location: "Pamir",
    images: ["/images/property-4.jpg"],
    price: 45,
    rating: 4.92,
    reviews: 56,
    type: "Yurt",
    host: "Superhost",
  },
  {
    id: 5,
    name: "Modern Loft in City Center",
    location: "Dushanbe",
    images: ["/images/property-5.jpg"],
    price: 72,
    rating: 4.85,
    reviews: 198,
    type: "Entire apartment",
    host: null,
  },
  {
    id: 6,
    name: "Cozy Mountain Lodge Retreat",
    location: "Khujand",
    images: ["/images/property-6.jpg"],
    price: 67,
    rating: 4.94,
    reviews: 112,
    type: "Entire cabin",
    host: "Superhost",
  },
]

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
    <Link
      href={`/property/${property.id}`}
      className="group block"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={property.images[currentImage]}
          alt={property.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Guest Favorite Badge */}
        {property.host === "Superhost" && (
          <div className="absolute left-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-medium text-foreground shadow-sm">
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
          className="absolute right-3 top-3 rounded-full p-2 transition-transform hover:scale-110"
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={cn(
              "h-6 w-6 drop-shadow-md transition-colors",
              isFavorite
                ? "fill-primary text-primary"
                : "fill-foreground/30 text-card stroke-[1.5]"
            )}
          />
        </button>

        {/* Image Navigation */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 opacity-0 shadow-md transition-all hover:scale-105 hover:bg-card group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 opacity-0 shadow-md transition-all hover:scale-105 hover:bg-card group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </>
        )}

        {/* Image Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {property.images.map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-colors",
                  idx === currentImage ? "bg-card" : "bg-card/50"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-foreground line-clamp-1">
            {property.location}, Tajikistan
          </h3>
          <div className="flex shrink-0 items-center gap-1">
            <Star className="h-4 w-4 fill-foreground text-foreground" />
            <span className="text-sm font-medium text-foreground">
              {property.rating.toFixed(2)}
            </span>
          </div>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground line-clamp-1">
          {property.name}
        </p>
        <p className="text-sm text-muted-foreground">{property.type}</p>
        <p className="mt-1.5">
          <span className="font-semibold text-foreground">${property.price}</span>
          <span className="text-foreground"> night</span>
        </p>
      </div>
    </Link>
  )
}

export function PopularStaysSection() {
  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground">
            Popular stays in Tajikistan
          </h2>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-lg border-foreground px-6 text-foreground hover:bg-foreground hover:text-background"
          >
            Show all stays
          </Button>
        </div>
      </div>
    </section>
  )
}
