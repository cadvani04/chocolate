import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <h1 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
          Contact
        </h1>
        <p className="text-base text-[#4a4a4a] leading-relaxed max-w-2xl">
          We would love to hear from you. Get in touch for reservations, private events, or any questions.
        </p>
      </section>

      {/* Contact Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column - Contact Details */}
            <div className="lg:col-span-4 space-y-10">
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                  Location
                </h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  1522 Pacific Avenue<br />
                  Santa Cruz, CA 95060
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                  Hours
                </h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Lunch Daily: Noon - 4pm<br />
                  Dinner Nightly: 5pm - 9:00pm
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                  Email
                </h3>
                <Link
                  href="mailto:shop@chocolatesantacruz.com"
                  className="text-sm text-[#4a4a4a] hover:text-[#1a1a1a] transition-colors"
                >
                  shop@chocolatesantacruz.com
                </Link>
              </div>

              <div>
                <h3 className="text-[11px] font-bold tracking-[0.15em] text-[#1a1a1a] uppercase mb-4">
                  Amenities
                </h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Heated Patio Dining<br />
                  Pets Welcomed
                </p>
              </div>
            </div>

            {/* Right Column - Map */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] bg-[#e0dcd6]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3187.8877661254!2d-122.02641368431!3d36.9714777799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e6a9a0c0c0c01%3A0x0!2s1522%20Pacific%20Ave%2C%20Santa%20Cruz%2C%20CA%2095060!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                  title="Chocolate Santa Cruz location"
                />
              </div>
              <div className="mt-4">
                <Link
                  href="https://maps.google.com/?q=1522+Pacific+Avenue+Santa+Cruz+CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium tracking-[0.1em] text-[#1a1a1a] underline underline-offset-4"
                >
                  Open in Google Maps
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://chocolatesantacruz.com/wp-content/uploads/2022/08/Dozen-Truffles--1024x862.jpeg"
                alt="Handcrafted chocolate truffles"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-6">
                Celebrating 26 Years
              </h2>
              <p className="text-base text-[#4a4a4a] leading-relaxed mb-6">
                For over two decades, Chocolat Downtown has been a cornerstone of Pacific Avenue in Santa Cruz. We believe in real food that celebrates the rich diversity of American culinary traditions.
              </p>
              <Link
                href="/reservations"
                className="inline-block text-[11px] font-medium tracking-[0.15em] text-[#1a1a1a] border border-[#1a1a1a] px-8 py-4 uppercase hover:bg-[#1a1a1a] hover:text-[#f5f1eb] transition-colors"
              >
                Make a Reservation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
