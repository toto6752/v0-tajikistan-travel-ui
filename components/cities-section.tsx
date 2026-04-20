import { ArrowRight } from "lucide-react"

const cities = [
  {
    name: "Dushanbe",
    description: "The capital city with modern comforts and rich culture",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&q=80",
    properties: 124,
  },
  {
    name: "Khujand",
    description: "Ancient Silk Road city with vibrant bazaars",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=600&q=80",
    properties: 87,
  },
  {
    name: "Pamir",
    description: "The Roof of the World with breathtaking mountain views",
    image: "https://images.unsplash.com/photo-1502786129293-79981df4e689?w=600&q=80",
    properties: 56,
  },
]

export function CitiesSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Explore Tajikistan
            </h2>
            <p className="mt-2 text-muted-foreground">
              Discover unique destinations across the country
            </p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View all destinations
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <div
              key={city.name}
              className="group relative overflow-hidden rounded-2xl bg-card cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-semibold text-card">{city.name}</h3>
                <p className="mt-1 text-sm text-card/80">{city.description}</p>
                <p className="mt-3 text-sm font-medium text-card">
                  {city.properties} properties
                </p>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 sm:hidden flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          View all destinations
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
