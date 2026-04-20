import Link from "next/link"

const footerLinks = {
  support: [
    { name: "Help Center", href: "#" },
    { name: "Safety information", href: "#" },
    { name: "Cancellation options", href: "#" },
    { name: "Report a concern", href: "#" },
  ],
  hosting: [
    { name: "List your property", href: "#" },
    { name: "Host resources", href: "#" },
    { name: "Community forum", href: "#" },
    { name: "Responsible hosting", href: "#" },
  ],
  tajikistan: [
    { name: "Dushanbe guide", href: "#" },
    { name: "Pamir Highway", href: "#" },
    { name: "Travel tips", href: "#" },
    { name: "Local experiences", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-xl font-semibold text-foreground">Safarify</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Discover authentic stays and experiences in Tajikistan. Your gateway to Central Asia&apos;s hidden gem.
            </p>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold text-foreground">Hosting</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.hosting.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tajikistan */}
          <div>
            <h3 className="font-semibold text-foreground">Explore Tajikistan</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.tajikistan.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; 2026 Safarify. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
