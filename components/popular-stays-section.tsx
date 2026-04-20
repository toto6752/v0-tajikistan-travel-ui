"use client"

import { useState } from "react"
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const properties = [
  {
    id: 1,
    name: "Mountain View Guesthouse",
    location: "Dushanbe, Tajikistan",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
    ],
    price: 45,
    rating: 4.92,
    reviews: 128,
    type: "Entire guesthouse",
  },
  {
    id: 2,
    name: "Traditional Pamiri Home",
    location: "Khorog, Pamir",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
    ],
    price: 35,
    rating: 4.87,
    reviews: 94,
    type: "Homestay",
  },
  {
    id: 3,
    name: "Silk Road Boutique Hotel",
    location: "Khujand, Tajikistan",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    ],
    price: 78,
    rating: 4.95,
    reviews: 212,
    type: "Hotel room",
  },
  {
    id: 4,
    name: "Yurt Camp Experience",
    location: "Iskanderkul Lake",
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80",
    ],
    price: 28,
    rating: 4.78,
    reviews: 67,
    type: "Yurt camp",
  },
  {
    id: 5,
    name: "Modern City Apartment",
    location: "Dushanbe Center",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    ],
    price: 52,
    rating: 4.89,
    reviews: 156,
    type: "Entire apartment",
  },
  {
    id: 6,
    name: "Historic Caravanserai Stay",
    location: "Penjikent, Tajikistan",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
      "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600&q=80",
    ],
    price: 42,
    rating: 4.91,
    reviews: 89,
    type: "Historic building",
  },
]

function PropertyCard({ property }: { property: typeof properties[0] }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImage((prev) => (prev + 1) % property.images.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length)
  }

  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <img
          src={property.images[currentImage]}
          alt={property.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className="absolute right-3 top-3 p-2 rounded-full bg-card/20 backdrop-blur-sm hover:bg-card/40 transition-colors"
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-colors",
              isFavorite ? "fill-primary text-primary" : "text-card"
            )}
          />
        </button>

        {/* Image Navigation */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-card/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-card"
            >
              <ChevronLeft className="h-4 w-4 text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-card/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-card"
            >
              <ChevronRight className="h-4 w-4 text-foreground" />
            </button>
          </>
        )}

        {/* Image Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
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
        <div className="flex items-start justify-between">
          <h3 className="font-medium text-foreground line-clamp-1">{property.name}</h3>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <Star className="h-4 w-4 fill-foreground text-foreground" />
            <span className="text-sm font-medium text-foreground">{property.rating}</span>
            <span className="text-sm text-muted-foreground">({property.reviews})</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">{property.location}</p>
        <p className="text-sm text-muted-foreground">{property.type}</p>
        <p className="mt-2">
          <span className="font-semibold text-foreground">${property.price}</span>
          <span className="text-muted-foreground"> / night</span>
        </p>
      </div>
    </div>
  )
}

export function PopularStaysSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Popular stays in Tajikistan
          </h2>
          <p className="mt-2 text-muted-foreground">
            Hand-picked properties loved by travelers
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="rounded-lg border-foreground text-foreground hover:bg-foreground hover:text-card">
            Show all stays
          </Button>
        </div>
      </div>
    </section>
  )
}
