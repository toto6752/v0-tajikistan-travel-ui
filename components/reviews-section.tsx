"use client"

import { Star } from "lucide-react"
import Image from "next/image"

const reviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "London, UK",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    property: "Pamiri Heritage House",
    review: "Absolutely breathtaking! The traditional Pamiri house exceeded all expectations. The host family treated us like royalty.",
  },
  {
    id: 2,
    name: "Marcus Chen",
    location: "Singapore",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 5,
    property: "Modern Dushanbe Apartment",
    review: "Perfect city base for exploring. The apartment was spotless, modern, and exactly as pictured. Highly recommend!",
  },
  {
    id: 3,
    name: "Elena Petrova",
    location: "Moscow, Russia",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    property: "Yurt Camp at Yashikul",
    review: "A once-in-a-lifetime experience. Sleeping in a yurt under a sky full of stars was magical. Will definitely return!",
  },
  {
    id: 4,
    name: "James Wilson",
    location: "Toronto, Canada",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 5,
    property: "Silk Road Boutique Hotel",
    review: "Great location in Khujand with beautiful Silk Road decor. The staff went above and beyond. Would stay again.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            What guests are saying
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Real reviews from travelers who discovered Tajikistan with us
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col rounded-xl border border-border/60 bg-card p-5"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{review.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{review.location}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <StarRating rating={review.rating} />
              </div>

              <p className="mt-1 text-xs font-medium text-primary">{review.property}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{review.review}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card px-5 py-2.5 shadow-sm">
            <div className="flex -space-x-2">
              {[1, 3, 5, 8].map((img) => (
                <div
                  key={img}
                  className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-card"
                >
                  <Image
                    src={`https://i.pravatar.cc/150?img=${img}`}
                    alt="Guest"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Join <span className="font-semibold text-foreground">2,500+</span> happy travelers
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
