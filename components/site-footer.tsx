import Image from "next/image"
import Link from "next/link"

const navItems = [
  { name: "RESERVATIONS", href: "/reservations" },
  { name: "MENU", href: "/menu" },
  { name: "DRINKS", href: "/drinks" },
  { name: "PRIVATE EVENTS", href: "/private-events" },
  { name: "CONTACT", href: "/contact" },
]

export function SiteFooter() {
  return (
    <footer className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
      <div className="border-t border-[#e0dcd6] pt-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex items-center gap-8">
            <div className="relative w-16 h-16">
              <Image
                src="https://chocolatesantacruz.com/wp-content/uploads/2024/11/2024Weblogo-sm-1-150x150.png"
                alt="Chocolate Santa Cruz"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <span className="text-sm text-[#8a8a8a]">
              Proudly Powered by WordPress
            </span>
          </div>
          <nav className="flex flex-wrap gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[10px] tracking-[0.15em] text-[#8a8a8a] hover:text-[#1a1a1a] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
