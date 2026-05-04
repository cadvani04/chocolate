import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero Section - Split Layout */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3 space-y-10">
            <div>
              <Link 
                href="/reservations" 
                className="text-[11px] font-medium tracking-[0.15em] text-[#1a1a1a] underline underline-offset-4 decoration-[#1a1a1a] uppercase"
              >
                Make a Reservation
              </Link>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] mb-3 uppercase">
                Location
              </h3>
              <p className="text-sm font-normal text-[#4a4a4a] leading-relaxed">
                1522 Pacific Avenue,<br />
                Santa Cruz, CA 95060
              </p>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] mb-3 uppercase">
                Opening Hours
              </h3>
              <p className="text-sm font-normal text-[#4a4a4a] leading-relaxed mb-4">
                Lunch Daily: Noon-4pm<br />
                Dinner Nightly 5pm-9:00pm
              </p>
              <p className="text-sm font-normal text-[#4a4a4a] leading-relaxed mb-4">
                Open Daily for Lunch & Dinner
              </p>
              <p className="text-sm font-medium text-[#4a4a4a] leading-relaxed italic">
                Celebrating 26 years!
              </p>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] mb-3 uppercase">
                Contact
              </h3>
              <p className="text-sm font-normal text-[#4a4a4a] leading-relaxed">
                shop@chocolatesantacruz.com
              </p>
            </div>

            <div>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                Heated Patio Dining.<br />
                Pets Welcomed
              </p>
            </div>
          </aside>

          {/* Main Hero Image - Truffles */}
          <div className="lg:col-span-9">
            <div className="relative aspect-[4/3] lg:aspect-[16/10] w-full">
              <Image
                src="https://chocolatesantacruz.com/wp-content/uploads/2022/08/Dozen-Truffles--1024x862.jpeg"
                alt="Chocolate Santa Cruz signature truffles"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16 lg:pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-xs font-medium tracking-[0.2em] text-[#1a1a1a] mb-6 uppercase">
                Real Food <span className="mx-2">•</span> Desserts
              </h2>
              <p className="text-base font-normal text-[#4a4a4a] leading-[1.8]">
                Restaurant and Bar. Chocolat Downtown has been a cornerstone of Pacific Avenue in Santa Cruz for over two decades. We believe in real food that celebrates the rich diversity of American culinary traditions.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#1a1a1a] mb-6 uppercase">
                Cocktails
              </h3>
              <p className="text-base font-normal text-[#4a4a4a] leading-[1.8]">
                Our ethos - refined, simple, hospitable dining - has not changed in that time but our essence comes from that evolution, from reflecting and embracing neighborhood and city, and the changing nature of the way people like to eat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Truffles Image */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="relative aspect-[21/9] w-full">
          <Image
            src="https://chocolatesantacruz.com/wp-content/uploads/2022/08/Dozen-Truffles-.jpeg"
            alt="Handcrafted chocolate truffles"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16 lg:pt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Link href="/menu" className="group">
              <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-[#e8e4de]">
                <Image
                  src="https://chocolatesantacruz.com/wp-content/uploads/2022/08/Dozen-Truffles--500x421.jpeg"
                  alt="View our menu"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] mb-2 uppercase">
                The Menu
              </h3>
              <p className="text-sm text-[#4a4a4a]">
                Explore our lunch and dinner offerings
              </p>
            </Link>

            <Link href="/drinks" className="group">
              <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-[#e8e4de] flex items-center justify-center">
                <Image
                  src="https://chocolatesantacruz.com/wp-content/uploads/2024/11/2024Weblogo-sm-1.png"
                  alt="View our drinks"
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] mb-2 uppercase">
                Drinks
              </h3>
              <p className="text-sm text-[#4a4a4a]">
                Craft cocktails and hot chocolates
              </p>
            </Link>

            <Link href="/private-events" className="group">
              <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-[#e8e4de] flex items-center justify-center">
                <Image
                  src="https://chocolatesantacruz.com/wp-content/uploads/2024/11/2024Weblogo-sm-1.png"
                  alt="Private events"
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] mb-2 uppercase">
                Private Events
              </h3>
              <p className="text-sm text-[#4a4a4a]">
                Host your special occasion with us
              </p>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
