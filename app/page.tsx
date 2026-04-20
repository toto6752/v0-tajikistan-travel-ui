"use client"

import { useState, useRef } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CitiesSection } from "@/components/cities-section"
import { PopularStaysSection } from "@/components/popular-stays-section"
import { SearchResultsSection } from "@/components/search-results-section"
import { Footer } from "@/components/footer"
import { AiAssistantButton } from "@/components/ai-assistant-button"
import { StatsSection } from "@/components/stats-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { ReviewsSection } from "@/components/reviews-section"

export default function Home() {
  const [searchParams, setSearchParams] = useState({
    city: "",
    priceRange: "",
    propertyType: "",
  })
  const [isSearchActive, setIsSearchActive] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)

  const handleSearch = () => {
    const hasFilters = searchParams.city || searchParams.priceRange || searchParams.propertyType
    if (hasFilters) {
      setIsSearchActive(true)
      // Scroll to results after a brief delay to allow render
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 100)
    }
  }

  const handleClearFilters = () => {
    setSearchParams({ city: "", priceRange: "", propertyType: "" })
    setIsSearchActive(false)
  }

  const handleRemoveFilter = (key: keyof typeof searchParams) => {
    const newParams = { ...searchParams, [key]: "" }
    setSearchParams(newParams)
    
    // If no filters remain, hide search results
    const hasFilters = newParams.city || newParams.priceRange || newParams.propertyType
    if (!hasFilters) {
      setIsSearchActive(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection 
          searchParams={searchParams} 
          setSearchParams={setSearchParams} 
          onSearch={handleSearch}
        />
        
        {isSearchActive ? (
          <div ref={resultsRef}>
            <SearchResultsSection
              searchParams={searchParams}
              onClearFilters={handleClearFilters}
              onRemoveFilter={handleRemoveFilter}
            />
          </div>
        ) : (
          <>
            <StatsSection />
            <CitiesSection />
            <PopularStaysSection />
            <WhyChooseSection />
            <ReviewsSection />
          </>
        )}
      </main>
      <Footer />
      <AiAssistantButton />
    </div>
  )
}
