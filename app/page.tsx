"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CitiesSection } from "@/components/cities-section"
import { PopularStaysSection } from "@/components/popular-stays-section"
import { Footer } from "@/components/footer"
import { AiAssistantButton } from "@/components/ai-assistant-button"

export default function Home() {
  const [searchParams, setSearchParams] = useState({
    city: "",
    priceRange: "",
    propertyType: "",
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection searchParams={searchParams} setSearchParams={setSearchParams} />
        <CitiesSection />
        <PopularStaysSection />
      </main>
      <Footer />
      <AiAssistantButton />
    </div>
  )
}
