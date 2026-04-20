"use client"

import { Search, MapPin, DollarSign, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SearchParams {
  city: string
  priceRange: string
  propertyType: string
}

interface HeroSectionProps {
  searchParams: SearchParams
  setSearchParams: (params: SearchParams) => void
  onSearch: () => void
}

export function HeroSection({ searchParams, setSearchParams, onSearch }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1565018054866-968e244e0c66?w=1920&q=80"
          alt="Pamir Mountains, Tajikistan"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-foreground/40 to-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover Tajikistan
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/90 sm:text-xl">
            Unique stays among the Pamir Mountains, ancient Silk Road cities, and welcoming local hosts.
          </p>
        </div>

        {/* Search Box */}
        <div className="mt-10 max-w-3xl">
          <div className="rounded-2xl bg-card p-3 shadow-2xl sm:p-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {/* City */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  Where
                </label>
                <Select
                  value={searchParams.city}
                  onValueChange={(value) => setSearchParams({ ...searchParams, city: value })}
                >
                  <SelectTrigger className="h-11 w-full border-0 bg-muted/50 text-sm font-medium shadow-none focus:bg-muted">
                    <SelectValue placeholder="Any destination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dushanbe">Dushanbe</SelectItem>
                    <SelectItem value="khujand">Khujand</SelectItem>
                    <SelectItem value="pamir">Pamir</SelectItem>
                    <SelectItem value="iskanderkul">Iskanderkul</SelectItem>
                    <SelectItem value="penjikent">Penjikent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <DollarSign className="h-3.5 w-3.5" />
                  Budget
                </label>
                <Select
                  value={searchParams.priceRange}
                  onValueChange={(value) => setSearchParams({ ...searchParams, priceRange: value })}
                >
                  <SelectTrigger className="h-11 w-full border-0 bg-muted/50 text-sm font-medium shadow-none focus:bg-muted">
                    <SelectValue placeholder="Any price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="budget">Under $30/night</SelectItem>
                    <SelectItem value="mid">$30 - $80/night</SelectItem>
                    <SelectItem value="luxury">$80+/night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Property Type */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Home className="h-3.5 w-3.5" />
                  Type
                </label>
                <Select
                  value={searchParams.propertyType}
                  onValueChange={(value) => setSearchParams({ ...searchParams, propertyType: value })}
                >
                  <SelectTrigger className="h-11 w-full border-0 bg-muted/50 text-sm font-medium shadow-none focus:bg-muted">
                    <SelectValue placeholder="Any type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="guesthouse">Guesthouse</SelectItem>
                    <SelectItem value="homestay">Homestay</SelectItem>
                    <SelectItem value="hotel">Hotel</SelectItem>
                    <SelectItem value="yurt">Yurt Camp</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <Button 
                  onClick={onSearch}
                  className="h-11 w-full gap-2 bg-primary text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg"
                >
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
