"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "RESERVATIONS", href: "/reservations" },
  { name: "MENU", href: "/menu" },
  { name: "DRINKS", href: "/drinks" },
  { name: "PRIVATE EVENTS", href: "/private-events" },
  { name: "CONTACT", href: "/contact" },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#f5f1eb] border-b border-[#e0dcd6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image
                src="https://chocolatesantacruz.com/wp-content/uploads/2024/11/2024Weblogo-sm-1-150x150.png"
                alt="Chocolate Santa Cruz"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.2em] text-[#1a1a1a] hover:text-[#8a8a8a] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={cn("block h-px bg-[#1a1a1a] transition-all", mobileMenuOpen && "rotate-45 translate-y-2")} />
              <span className={cn("block h-px bg-[#1a1a1a] transition-all", mobileMenuOpen && "opacity-0")} />
              <span className={cn("block h-px bg-[#1a1a1a] transition-all", mobileMenuOpen && "-rotate-45 -translate-y-2")} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-6 border-t border-[#e0dcd6]">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-[11px] font-medium tracking-[0.2em] text-[#1a1a1a]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
