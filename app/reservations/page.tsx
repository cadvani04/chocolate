import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              Reservations
            </h1>
            <p className="text-base text-[#4a4a4a] leading-relaxed mb-8">
              We recommend making a reservation to ensure your table, especially for dinner service and weekends.
            </p>
            <Link
              href="mailto:shop@chocolatesantacruz.com?subject=Reservation Request"
              className="inline-block text-[11px] font-medium tracking-[0.15em] text-[#1a1a1a] border border-[#1a1a1a] px-8 py-4 uppercase hover:bg-[#1a1a1a] hover:text-[#f5f1eb] transition-colors"
            >
              Request a Table
            </Link>
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/restaurant-interior.jpg"
              alt="Restaurant interior"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Location
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed mb-4">
                1522 Pacific Avenue<br />
                Santa Cruz, CA 95060
              </p>
              <Link
                href="https://maps.google.com/?q=1522+Pacific+Avenue+Santa+Cruz+CA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium tracking-[0.1em] text-[#1a1a1a] underline underline-offset-4"
              >
                Get Directions
              </Link>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Hours
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                <span className="font-medium">Lunch</span><br />
                Daily: Noon - 4pm<br /><br />
                <span className="font-medium">Dinner</span><br />
                Nightly: 5pm - 9:00pm
              </p>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                Contact
              </h3>
              <p className="text-sm text-[#4a4a4a] leading-relaxed mb-4">
                shop@chocolatesantacruz.com
              </p>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                For parties of 8 or more, please contact us directly to arrange seating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-6">
                Dining Options
              </h2>
              <div className="space-y-4 text-sm text-[#4a4a4a] leading-relaxed">
                <p>
                  <span className="font-medium text-[#1a1a1a]">Heated Patio Dining</span><br />
                  Enjoy our beautiful outdoor patio, available year-round with heating.
                </p>
                <p>
                  <span className="font-medium text-[#1a1a1a]">Pets Welcomed</span><br />
                  Well-behaved pets are welcome on our patio.
                </p>
                <p>
                  <span className="font-medium text-[#1a1a1a]">Private Dining</span><br />
                  For special occasions, inquire about our private dining room.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-6">
                Good to Know
              </h2>
              <div className="space-y-4 text-sm text-[#4a4a4a] leading-relaxed">
                <p>
                  <span className="font-medium text-[#1a1a1a]">Dietary Accommodations</span><br />
                  We offer gluten-free, vegetarian, and vegan options. Please inform us of any allergies.
                </p>
                <p>
                  <span className="font-medium text-[#1a1a1a]">Celebrating 26 Years</span><br />
                  Thank you for being part of our story on Pacific Avenue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
