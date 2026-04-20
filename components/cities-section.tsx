import { ArrowRight } from "lucide-react"

const cities = [
  {
    name: "Dushanbe",
    description: "Capital city with modern comforts",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&q=80",
    properties: 124,
  },
  {
    name: "Khujand",
    description: "Ancient Silk Road trading hub",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=600&q=80",
    properties: 87,
  },
  {
    name: "Pamir",
    description: "The Roof of the World",
    image: "https://images.unsplash.com/photo-1502786129293-79981df4e689?w=600&q=80",
    properties: 56,
  },
]

export function CitiesSection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Explore destinations
            </h2>
            <p className="mt-1.5 text-muted-foreground">
              Find your perfect stay across Tajikistan
            </p>
          </div>
          <button className="hidden items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80 sm:flex">
            View all
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {cities.map((city) => (
            <div
              key={city.name}
              className="group relative cursor-pointer overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-xl font-semibold text-white">{city.name}</h3>
                <p className="mt-0.5 text-sm text-white/80">{city.description}</p>
                <p className="mt-2 text-sm font-medium text-white/90">
                  {city.properties} properties
                </p>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80 sm:hidden">
          View all destinations
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
