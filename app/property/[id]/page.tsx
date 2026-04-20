"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  Share,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Users,
  Bed,
  Bath,
  DoorOpen,
  Wifi,
  CookingPot,
  Car,
  TreeDeciduous,
  Coffee,
  Snowflake,
  Flame,
  Mountain,
  Baby,
  ConciergeBell,
  Wine,
  Tv,
  Lock,
  ArrowUpDown,
  Waves,
  Footprints,
  WashingMachine,
  Dumbbell,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { getPropertyById, amenitiesMap } from "@/lib/properties"

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  Wifi,
  CookingPot,
  Car,
  TreeDeciduous,
  Coffee,
  Snowflake,
  Flame,
  Mountain,
  Baby,
  ConciergeBell,
  Wine,
  Tv,
  Lock,
  ArrowUpDown,
  Waves,
  Footprints,
  WashingMachine,
  Dumbbell,
}

export default function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const property = getPropertyById(parseInt(id))

  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const [showAIChat, setShowAIChat] = useState(false)
  const [aiMessage, setAiMessage] = useState("")

  if (!property) {
    notFound()
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % property.images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length)
  }

  const whatsappMessage = `Hello, I want to book this property in Tajikistan: "${property.name}" in ${property.location}. Is it available?`
  const whatsappUrl = `https://wa.me/${property.hostPhone.replace(/\+/g, "")}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground transition-colors hover:text-muted-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back to search</span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-foreground"
              onClick={() => navigator.share?.({ title: property.name, url: window.location.href })}
            >
              <Share className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-foreground"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart
                className={cn(
                  "h-4 w-4",
                  isFavorite ? "fill-primary text-primary" : ""
                )}
              />
              <span className="hidden sm:inline">Save</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Image Gallery */}
        <div className="relative mb-8 overflow-hidden rounded-2xl">
          <div className="aspect-[16/9] sm:aspect-[2/1] lg:aspect-[3/1]">
            <img
              src={property.images[currentImage]}
              alt={property.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 shadow-lg transition-all hover:scale-105 hover:bg-card"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 shadow-lg transition-all hover:scale-105 hover:bg-card"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5 text-foreground" />
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 right-4 rounded-lg bg-foreground/80 px-3 py-1.5 text-sm text-background">
            {currentImage + 1} / {property.images.length}
          </div>

          {/* Guest Favorite Badge */}
          {property.host === "Superhost" && (
            <div className="absolute left-4 top-4 rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg">
              Guest favorite
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-foreground sm:text-3xl text-balance">
                {property.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-foreground text-foreground" />
                  <span className="font-medium text-foreground">{property.rating.toFixed(2)}</span>
                </div>
                <span>·</span>
                <span className="underline">{property.reviews} reviews</span>
                <span>·</span>
                <span>{property.fullLocation}</span>
              </div>
            </div>

            {/* Property Stats */}
            <div className="mb-8 flex flex-wrap gap-4 border-b border-border pb-8">
              <div className="flex items-center gap-2 text-foreground">
                <Users className="h-5 w-5" />
                <span>{property.guests} guests</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <DoorOpen className="h-5 w-5" />
                <span>{property.bedrooms} bedroom{property.bedrooms > 1 ? "s" : ""}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Bed className="h-5 w-5" />
                <span>{property.beds} bed{property.beds > 1 ? "s" : ""}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Bath className="h-5 w-5" />
                <span>{property.bathrooms} bath{property.bathrooms > 1 ? "s" : ""}</span>
              </div>
            </div>

            {/* Host Info */}
            <div className="mb-8 flex items-center gap-4 border-b border-border pb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
                {property.hostName.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Hosted by {property.hostName}
                </p>
                {property.host === "Superhost" && (
                  <p className="text-sm text-muted-foreground">
                    Superhost · 5 years hosting
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 border-b border-border pb-8">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                About this place
              </h2>
              <p className="leading-relaxed text-foreground">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                What this place offers
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {property.amenities.map((amenity) => {
                  const amenityInfo = amenitiesMap[amenity]
                  if (!amenityInfo) return null
                  const IconComponent = iconComponents[amenityInfo.icon]
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-4 text-foreground"
                    >
                      {IconComponent && <IconComponent className="h-6 w-6" />}
                      <span>{amenityInfo.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-border shadow-xl">
              <CardContent className="p-6">
                {/* Price */}
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-2xl font-semibold text-foreground">
                    ${property.price}
                  </span>
                  <span className="text-foreground">night</span>
                </div>

                {/* Rating */}
                <div className="mb-6 flex items-center gap-2 rounded-lg bg-muted p-3">
                  <Star className="h-5 w-5 fill-foreground text-foreground" />
                  <span className="font-medium text-foreground">
                    {property.rating.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground">
                    · {property.reviews} reviews
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    asChild
                    className="w-full gap-3 bg-[#25D366] py-6 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-[#128C7E] hover:shadow-xl"
                    size="lg"
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-6 w-6" />
                      Contact owner on WhatsApp
                    </a>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    size="lg"
                    onClick={() => setShowAIChat(true)}
                  >
                    <Sparkles className="h-5 w-5" />
                    Ask AI about this place
                  </Button>
                </div>

                {/* Additional Info */}
                <p className="mt-6 text-center text-sm text-muted-foreground">
                  You won&apos;t be charged yet
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Mobile Sticky WhatsApp Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card p-4 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-foreground">${property.price} <span className="text-sm font-normal text-muted-foreground">night</span></p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
              <span>{property.rating.toFixed(2)}</span>
            </div>
          </div>
          <Button
            asChild
            className="gap-2 bg-[#25D366] px-6 text-white shadow-lg hover:bg-[#128C7E]"
            size="lg"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>

      {/* AI Chat Panel */}
      {showAIChat && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-4 backdrop-blur-sm sm:items-center">
          <Card className="w-full max-w-lg border-border shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">AI Assistant</p>
                  <p className="text-xs text-muted-foreground">
                    Ask anything about {property.name}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAIChat(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <CardContent className="p-4">
              <div className="mb-4 space-y-3">
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-sm text-foreground">
                    Hi! I can help answer questions about this property. What would you like to know?
                  </p>
                </div>

                {/* Suggested Questions */}
                <div className="flex flex-wrap gap-2">
                  {[
                    "Is it family-friendly?",
                    "What's nearby?",
                    "Best time to visit?",
                  ].map((question) => (
                    <button
                      key={question}
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
                      onClick={() => setAiMessage(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  placeholder="Type your question..."
                  className="flex-1 rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
