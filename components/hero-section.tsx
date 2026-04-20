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
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-card sm:text-5xl lg:text-6xl text-balance">
            Discover the Beauty of Tajikistan
          </h1>
          <p className="mt-6 text-lg text-card/90 sm:text-xl leading-relaxed">
            Find unique stays among the Pamir Mountains, ancient Silk Road cities, and welcoming local hosts.
          </p>
        </div>

        {/* Search Box */}
        <div className="mt-10 max-w-4xl">
          <div className="rounded-2xl bg-card p-4 shadow-xl sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* City */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  City
                </label>
                <Select
                  value={searchParams.city}
                  onValueChange={(value) => setSearchParams({ ...searchParams, city: value })}
                >
                  <SelectTrigger className="w-full bg-secondary border-0">
                    <SelectValue placeholder="Where are you going?" />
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
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <DollarSign className="h-4 w-4 text-primary" />
                  Price Range
                </label>
                <Select
                  value={searchParams.priceRange}
                  onValueChange={(value) => setSearchParams({ ...searchParams, priceRange: value })}
                >
                  <SelectTrigger className="w-full bg-secondary border-0">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="budget">Under $30/night</SelectItem>
                    <SelectItem value="mid">$30 - $80/night</SelectItem>
                    <SelectItem value="luxury">$80+/night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Property Type */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Home className="h-4 w-4 text-primary" />
                  Property Type
                </label>
                <Select
                  value={searchParams.propertyType}
                  onValueChange={(value) => setSearchParams({ ...searchParams, propertyType: value })}
                >
                  <SelectTrigger className="w-full bg-secondary border-0">
                    <SelectValue placeholder="Type of stay" />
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
                  className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Search className="mr-2 h-4 w-4" />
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
