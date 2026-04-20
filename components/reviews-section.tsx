"use client"

import { Star, Quote } from "lucide-react"
import Image from "next/image"

const reviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "London, UK",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    date: "March 2026",
    property: "Pamiri Heritage House",
    review: "Absolutely breathtaking experience! The traditional Pamiri house exceeded all expectations. The host family treated us like royalty, and the mountain views were unforgettable. Safarify made booking so easy.",
  },
  {
    id: 2,
    name: "Marcus Chen",
    location: "Singapore",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 5,
    date: "February 2026",
    property: "Modern Dushanbe Apartment",
    review: "Perfect city base for exploring Tajikistan. The apartment was spotless, modern, and exactly as pictured. The host responded instantly on WhatsApp and even arranged airport pickup. Highly recommend!",
  },
  {
    id: 3,
    name: "Elena Petrova",
    location: "Moscow, Russia",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    date: "January 2026",
    property: "Yurt Camp at Yashikul Lake",
    review: "A once-in-a-lifetime experience. Sleeping in a yurt by the lake under a sky full of stars was magical. The AI assistant helped me find exactly what I was looking for. Will definitely return!",
  },
  {
    id: 4,
    name: "James Wilson",
    location: "Toronto, Canada",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 4,
    date: "December 2025",
    property: "Silk Road Boutique Hotel",
    review: "Great location in Khujand with beautiful Silk Road inspired decor. The staff went above and beyond. Only minor issue was hot water timing, but the host fixed it immediately. Would stay again.",
  },
  {
    id: 5,
    name: "Yuki Tanaka",
    location: "Tokyo, Japan",
    avatar: "https://i.pravatar.cc/150?img=9",
    rating: 5,
    date: "November 2025",
    property: "Mountain View Lodge",
    review: "The photos don&apos;t do it justice. Waking up to snow-capped Pamir peaks every morning was incredible. The lodge is cozy, warm, and the homemade breakfast was delicious. Thank you Safarify!",
  },
  {
    id: 6,
    name: "Anna Schmidt",
    location: "Berlin, Germany",
    avatar: "https://i.pravatar.cc/150?img=10",
    rating: 5,
    date: "October 2025",
    property: "Traditional Guesthouse",
    review: "Authentic Tajik hospitality at its finest. The carved wooden details, the handwoven carpets, the warmth of the hosts - everything was perfect. This platform made discovering hidden gems so easy.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            What our guests say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Real reviews from travelers who discovered Tajikistan with us
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10" />
              
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <StarRating rating={review.rating} />
                <span className="text-sm text-muted-foreground">{review.date}</span>
              </div>

              <p className="mt-1 text-sm font-medium text-primary">{review.property}</p>

              <p className="mt-3 flex-1 text-muted-foreground">{review.review}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 shadow-sm">
            <div className="flex">
              {[1, 3, 5, 8].map((img, i) => (
                <div
                  key={img}
                  className="relative -ml-2 h-8 w-8 overflow-hidden rounded-full border-2 border-card first:ml-0"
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
