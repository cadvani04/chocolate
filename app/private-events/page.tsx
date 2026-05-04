import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const services = [
  "Rehearsal Dinners",
  "Wedding Receptions",
  "Corporate Events",
  "Birthday Celebrations",
  "Anniversary Dinners",
  "Holiday Parties",
  "Cocktail Receptions",
  "Business Meetings",
]

export default function PrivateEventsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              Private Events
            </h1>
            <p className="text-base text-[#4a4a4a] leading-relaxed mb-8">
              Please email us at shop@chocolatesantacruz.com to arrange details rehearsal dinners, and other special events. We also offer cocktail catering bar service, wedding cakes, and wedding planning services.
            </p>
            <Link
              href="mailto:shop@chocolatesantacruz.com"
              className="inline-block text-[11px] font-medium tracking-[0.15em] text-[#1a1a1a] border border-[#1a1a1a] px-8 py-4 uppercase hover:bg-[#1a1a1a] hover:text-[#f5f1eb] transition-colors"
            >
              Enquire Now
            </Link>
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/private-dining.jpg"
              alt="Private dining room"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-sm text-[#4a4a4a]">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Capacity
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                Our private dining room accommodates up to 40 guests for seated dinners or 60 for cocktail receptions.
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Catering
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                We offer full-service catering including custom menus, bar service, and wedding cakes designed to your specifications.
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Contact
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                Email us at shop@chocolatesantacruz.com to discuss your event needs and receive a custom quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/restaurant-interior.jpg"
              alt="Restaurant interior"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/chocolate-dessert.jpg"
              alt="Chocolate dessert"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
