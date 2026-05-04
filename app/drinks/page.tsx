import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const cocktails = [
  { name: "Old Fashioned", price: "$14", desc: "Bourbon, sugar, Angostura bitters, orange peel." },
  { name: "Santa Cruz Mule", price: "$13", desc: "Local vodka, fresh lime, ginger beer, mint." },
  { name: "Espresso Martini", price: "$15", desc: "Vodka, Kahlúa, fresh espresso, vanilla." },
  { name: "Chocolate Manhattan", price: "$16", desc: "Rye whiskey, sweet vermouth, chocolate bitters, cherry." },
  { name: "Lavender Collins", price: "$14", desc: "Gin, lavender syrup, lemon, club soda." },
  { name: "Mezcal Negroni", price: "$15", desc: "Mezcal, Campari, sweet vermouth, orange." },
  { name: "Pacific Sunset", price: "$14", desc: "Tequila, blood orange, lime, agave, Tajín rim." },
  { name: "French 75", price: "$15", desc: "Gin, champagne, lemon, simple syrup." },
]

const wines = [
  { name: "House Red", price: "$10 / $38", desc: "California Cabernet Sauvignon blend." },
  { name: "House White", price: "$10 / $36", desc: "California Chardonnay." },
  { name: "Pinot Noir", price: "$14 / $52", desc: "Russian River Valley, Sonoma." },
  { name: "Sauvignon Blanc", price: "$12 / $44", desc: "Marlborough, New Zealand." },
  { name: "Prosecco", price: "$12 / $48", desc: "Extra Dry, Veneto, Italy." },
  { name: "Rosé", price: "$11 / $42", desc: "Provence, France." },
]

const beers = [
  { name: "Local IPA", price: "$8", desc: "Rotating selection from Santa Cruz breweries." },
  { name: "Pilsner", price: "$7", desc: "Crisp Czech-style lager." },
  { name: "Stout", price: "$8", desc: "Rich and creamy Irish-style stout." },
  { name: "Wheat Beer", price: "$7", desc: "Belgian-style witbier with orange and coriander." },
]

const nonAlcoholic = [
  { name: "Fresh Squeezed Juice", price: "$6", desc: "Orange, grapefruit, or seasonal blend." },
  { name: "Italian Soda", price: "$5", desc: "Choice of flavor with cream optional." },
  { name: "Sparkling Water", price: "$4", desc: "San Pellegrino." },
  { name: "Iced Tea", price: "$4", desc: "House-brewed, sweetened or unsweetened." },
  { name: "Coffee", price: "$4", desc: "Locally roasted. Espresso drinks available." },
]

export default function DrinksPage() {
  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              Drinks
            </h1>
            <p className="text-base text-[#4a4a4a] leading-relaxed">
              Craft cocktails, curated wines, local beers, and house-made beverages to complement your meal.
            </p>
          </div>
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/cocktails.jpg"
              alt="Craft cocktails"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Cocktails */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-12">
            Cocktails
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
            {cocktails.map((item, index) => (
              <div key={index} className="border-b border-[#e0dcd6] pb-6">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-base font-medium text-[#1a1a1a]">{item.name}</h3>
                  <span className="text-sm font-medium text-[#1a1a1a]">{item.price}</span>
                </div>
                <p className="text-sm text-[#4a4a4a]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wine */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="border-t border-[#e0dcd6] pt-16">
          <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-2">
            Wine
          </h2>
          <p className="text-sm text-[#8a8a8a] mb-12">Glass / Bottle</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
            {wines.map((item, index) => (
              <div key={index} className="border-b border-[#e0dcd6] pb-6">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-base font-medium text-[#1a1a1a]">{item.name}</h3>
                  <span className="text-sm font-medium text-[#1a1a1a]">{item.price}</span>
                </div>
                <p className="text-sm text-[#4a4a4a]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beer & Non-Alcoholic */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="border-t border-[#e0dcd6] pt-16">
            <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-12">
              Beer
            </h2>
            <div className="space-y-8">
              {beers.map((item, index) => (
                <div key={index} className="border-b border-[#e0dcd6] pb-6">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="text-base font-medium text-[#1a1a1a]">{item.name}</h3>
                    <span className="text-sm font-medium text-[#1a1a1a]">{item.price}</span>
                  </div>
                  <p className="text-sm text-[#4a4a4a]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#e0dcd6] pt-16">
            <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-12">
              Non-Alcoholic
            </h2>
            <div className="space-y-8">
              {nonAlcoholic.map((item, index) => (
                <div key={index} className="border-b border-[#e0dcd6] pb-6">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="text-base font-medium text-[#1a1a1a]">{item.name}</h3>
                    <span className="text-sm font-medium text-[#1a1a1a]">{item.price}</span>
                  </div>
                  <p className="text-sm text-[#4a4a4a]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
