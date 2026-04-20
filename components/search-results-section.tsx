"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Star, X, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { properties } from "@/lib/properties"

interface SearchParams {
  city: string
  priceRange: string
  propertyType: string
}

interface SearchResultsSectionProps {
  searchParams: SearchParams
  onClearFilters: () => void
  onRemoveFilter: (key: keyof SearchParams) => void
}

export function SearchResultsSection({ 
  searchParams, 
  onClearFilters,
  onRemoveFilter 
}: SearchResultsSectionProps) {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    )
  }

  // Filter properties based on search params
  const filteredProperties = properties.filter((property) => {
    // City filter
    if (searchParams.city) {
      const cityMatch = property.location.toLowerCase() === searchParams.city.toLowerCase()
      if (!cityMatch) return false
    }

    // Price range filter
    if (searchParams.priceRange) {
      switch (searchParams.priceRange) {
        case "budget":
          if (property.price >= 30) return false
          break
        case "mid":
          if (property.price < 30 || property.price > 80) return false
          break
        case "luxury":
          if (property.price <= 80) return false
          break
      }
    }

    // Property type filter
    if (searchParams.propertyType) {
      const typeMap: Record<string, string[]> = {
        guesthouse: ["guesthouse"],
        homestay: ["homestay"],
        hotel: ["hotel"],
        yurt: ["yurt"],
        apartment: ["apartment", "loft"],
        cabin: ["cabin", "lodge"],
      }
      const matchTypes = typeMap[searchParams.propertyType] || []
      const propertyTypeLower = property.type.toLowerCase()
      const matchFound = matchTypes.some((t) => propertyTypeLower.includes(t))
      if (!matchFound) return false
    }

    return true
  })

  const activeFilters = Object.entries(searchParams).filter(([, value]) => value !== "")

  const getFilterLabel = (key: string, value: string) => {
    const labels: Record<string, Record<string, string>> = {
      city: {
        dushanbe: "Dushanbe",
        khujand: "Khujand",
        pamir: "Pamir",
        iskanderkul: "Iskanderkul",
        penjikent: "Penjikent",
      },
      priceRange: {
        budget: "Under $30/night",
        mid: "$30 - $80/night",
        luxury: "$80+/night",
      },
      propertyType: {
        guesthouse: "Guesthouse",
        homestay: "Homestay",
        hotel: "Hotel",
        yurt: "Yurt Camp",
        apartment: "Apartment",
        cabin: "Cabin",
      },
    }
    return labels[key]?.[value] || value
  }

  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Results Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              {filteredProperties.length} {filteredProperties.length === 1 ? "stay" : "stays"} found
            </h2>
            <p className="mt-1 text-muted-foreground">
              Based on your search criteria
            </p>
          </div>
          
          {activeFilters.length > 0 && (
            <Button
              variant="outline"
              onClick={onClearFilters}
              className="gap-2 self-start"
            >
              <X className="h-4 w-4" />
              Clear all filters
            </Button>
          )}
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {activeFilters.map(([key, value]) => (
              <Badge
                key={key}
                variant="secondary"
                className="gap-1.5 py-1.5 pl-3 pr-2"
              >
                {getFilterLabel(key, value)}
                <button
                  onClick={() => onRemoveFilter(key as keyof SearchParams)}
                  className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Results Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <Link
                key={property.id}
                href={`/property/${property.id}`}
                className="group block"
              >
                <article className="overflow-hidden rounded-xl bg-card transition-shadow hover:shadow-lg">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={property.images[0]}
                      alt={property.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    
                    {/* Favorite Button */}
                    <button
                      onClick={(e) => toggleFavorite(property.id, e)}
                      className="absolute right-3 top-3 rounded-full bg-card/80 p-2 backdrop-blur-sm transition-colors hover:bg-card"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          favorites.includes(property.id)
                            ? "fill-primary text-primary"
                            : "text-foreground"
                        }`}
                      />
                    </button>

                    {/* Host Badge */}
                    {property.host && (
                      <div className="absolute left-3 top-3">
                        <Badge className="bg-card text-foreground shadow-md">
                          {property.host}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold text-foreground">
                          {property.name}
                        </h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {property.fullLocation}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {property.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-foreground text-foreground" />
                        <span className="font-medium">{property.rating.toFixed(2)}</span>
                        <span className="text-muted-foreground">({property.reviews})</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-lg font-bold text-foreground">
                        ${property.price}
                      </span>
                      <span className="text-muted-foreground">night</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-16 text-center">
            <div className="rounded-full bg-muted p-4">
              <SlidersHorizontal className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No properties found
            </h3>
            <p className="mt-2 max-w-sm text-muted-foreground">
              Try adjusting your filters or clearing them to see more options.
            </p>
            <Button onClick={onClearFilters} className="mt-6">
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
