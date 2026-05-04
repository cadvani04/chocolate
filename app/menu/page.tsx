"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const menuData = {
  lunch: {
    name: "Lunch Menu",
    description: "Served daily from Noon to 4pm",
    items: [
      { name: "Gluten-Free Mini Loaf", price: "$7", desc: "Light, and yet rich and delicious, this fragrant mini-loaf was developed for us by the folks at Red House Bakery." },
      { name: "House-Made Focaccia Basket", price: "$7", desc: "Fresh baked focaccia bread.", dietary: "vv" },
      { name: "Today's Quiche", price: "Ask", desc: "Ask your server for today's freshly made quiche selection." },
      { name: "Chicken Pie", price: "$17.50", desc: "Light, flaky crust; no soupy filling. Mary's free-range chicken with organic potatoes and vegetables." },
      { name: "Spiced Salmon and Black Beans Skillet", price: "$16.50", desc: "Canadian King Salmon with seasoned black beans.", dietary: "gf" },
      { name: "Roast Chicken Skillet with Barbecue Sauce", price: "$16.50", desc: "Mary's free-range chicken breast smothered in our house-made barbecue sauce.", dietary: "gf, sp" },
      { name: "Mo'le Lunch", price: "$16.50", desc: "Mary's chicken breast with our spicy poblano sauce." },
      { name: "Pasta Rosettes", price: "$16.50", desc: "Organic marinara, artichoke cream or pork bolognese." },
      { name: "Fresh Fettuccine", price: "$16.50", desc: "With organic marinara or pork bolognese, & Romano cheese." },
      { name: "Polenta Pie", price: "$16.50", desc: "Marinara or bolognese.", dietary: "gf" },
      { name: "Roast Pork Skillet", price: "$16.50", desc: "With potatoes.", dietary: "gf, sp" },
      { name: "Veg Sandwich", price: "$14.50", desc: "Sundried tomato pesto, portobellos, artichoke hearts, & provolone.", dietary: "v" },
      { name: "BBQ Pork Sandwich", price: "$16.50", desc: "On our focaccia or house-made GF Mini Loaf.", dietary: "sp" },
      { name: "Chicken-Pesto Sandwich", price: "$17.50", desc: "Sundried tomatoes & provolone." },
      { name: "Marinara Pot", price: "$14.50", desc: "With pesto and mozzarella. Served with house-made focaccia." },
      { name: "Cheese Pots: Gruyere-Onion, or Artichoke-Gouda", price: "$16.50", desc: "With house-made focaccia." },
    ],
  },
  appetizers: {
    name: "Appetizers / Small Plates",
    description: "Perfect for sharing",
    items: [
      { name: "Antipasto Platter", desc: "A sampler platter of pestos, cheeses and roasted & pickled vegetables. Fun to share. Served with our house-made focaccia. (can be made GF)" },
      { name: "Artichoke & Cheese Pot", desc: "A sizzling pot of melted Asiago and ricotta cheeses, with sliced artichoke hearts and a splash of white wine. Served with Baguette from \"Adorable French Bakery\"" },
      { name: "Brussels Sprouts", desc: "Organic Brussels sprouts from Rodoni farms. Roasted with Tellicherry black pepper and smoked sea salt. Served with sesame dipping sauce.", dietary: "GF" },
      { name: "Gluten-Free Mini Loaf", desc: "Light, and yet rich and delicious, this fragrant mini-loaf was developed for us by the folks at Red House Bakery. Served with butter." },
      { name: "Marinara and Pesto Pot", desc: "Served with our house-made focaccia, for dipping." },
      { name: "Portobello Mushroom Dripping with Gorgonzola", desc: "A roasted portobello mushroom sitting on a wedge of flaky butter pastry, and topped with melted gorgonzola cheese. Drizzled with balsamic reduction and sprayed with white truffle-olive oil." },
      { name: "Roast Chicken Skillet Appetizer", desc: "Mary's free-range chicken breast smothered in our house-made barbecue sauce. Served in an iron skillet with our house-made focaccia." },
    ],
  },
  salads: {
    name: "Salads & Soups",
    description: "Fresh and seasonal",
    items: [
      { name: "Caesar Salad", desc: "Chopped organic romaine lettuce, tossed in our vegetarian caesar dressing. Topped with toasted walnuts and pecorino Romano." },
      { name: "Chicken Soup", desc: "Mary's chicken with organic vegetables and potatoes. Served with organic sourdough bread from Companion Bakery." },
      { name: "Greek Salad", desc: "Organic romaine lettuce, house-marinated organic cucumbers, kalamata olives, feta, organic tomatoes, pickled red onion and our lemon-XV olive oil dressing." },
      { name: "House Salad", desc: "Organic baby greens, tomatoes and house-pickled cucumbers. With our balsamic vinaigrette." },
      { name: "Mediterranean Salad", desc: "Sun-dried tomatoes, artichoke hearts, kalamata olives, Romano cheese, and roasted pistachios. With our lemon dressing on the side." },
      { name: "Shiitake Soup", desc: "Organic shiitake mushrooms, spinach and onions make up this miso-based, vegan soup. Served with organic sourdough bread from Companion Bakery.", dietary: "vg" },
    ],
  },
  mains: {
    name: "Main Courses",
    description: "Dinner served nightly",
    items: [
      { name: "Chicken Parmesan", desc: "Roasted Mary's boneless chicken breast, with organic marinara, fior di latte, and pecorino Romano. Sizzling golden." },
      { name: "Chicken Pie", desc: "Light, flaky crust; no soupy filling. Mary's free-range Chicken with organic potatoes and vegetables. Our chicken gravy on the side." },
      { name: "Eggplant Parmesan", desc: "Organic eggplant from Live Earth Farms, roasted and then layered with organic marinara sauce, provolone and pecorino romano cheeses.", dietary: "gf, v" },
      { name: "Hand-Rolled Fettuccine", desc: "A generous portion of hand-rolled fettuccine topped with Romano cheese. Choice of: Organic Marinara, Bolognese (pork), or Classic Pesto." },
      { name: "Mo'le Plate", desc: "Traditional Mexican dish. Choice of Rich Oaxaqueño, Spicy Poblano, or Amarillo with cumin and saffron. Mary's free-range boneless chicken breast. Sub jumbo shrimp +$3." },
      { name: "Mo'le Trio", desc: "All 3 sauces in a 3 compartment cast iron tray: Rich Oaxaqueño, Spicy-Chocolaty Poblano & Amarillo. Mary's free-range boneless chicken breast." },
      { name: "Pasta Rosettes", desc: "Hand-rolled pasta, stuffed with ricotta and Romano Cheeses. Choice of: Organic Marinara, Artichoke Cream, Bolognese (pork), or Classic Pesto." },
      { name: "Polenta Plate", desc: "Baked here with corn, onions, eggs, asiago, provolone and Romano cheese.", dietary: "V, GF" },
      { name: "Sesame-Ginger Salmon", desc: "Canadian King Salmon, roasted until golden. Topped with a slightly sweet, very gingery glaze, candied ginger and sesame seeds." },
      { name: "Spicy Chocolate BBQ Pork", desc: "Our roast free-range pork, slow roasted and simmered in our own dark chocolate barbecue sauce. Slightly spicy." },
      { name: "Vegan Mo'le", desc: "Roasted organic seasonal vegetable, smothered in our spicy Amarillo Mo'le sauce.", dietary: "vg, gf, nuts" },
    ],
  },
  desserts: {
    name: "Desserts",
    description: "House-made sweets",
    items: [
      { name: "Big Warm Cupcake", desc: "Chocolate cupcake served warm and drenched in bittersweet chocolate ganache. Decorated with rich whipped cream.", dietary: "gf" },
      { name: "Canoli", desc: "A crispy pastry tube, filled with sweetened ricotta, our house-candied oranges, and bittersweet chocolate bits." },
      { name: "Cherry Chocolate Mousse Cake", desc: "Organic cherries, dark chocolate cake and rich chocolate mousse, covered in bittersweet ganache.", dietary: "gf" },
      { name: "Chocolate Cream Pie", desc: "Rich custard filling made with Columbian bittersweet chocolate. Our crust is made with grated almonds and chocolate.", dietary: "gf" },
      { name: "Chocolate Ecstasy Sundae", desc: "Darkest Chocolate gelato in a pool of bittersweet ganache. Topped with dark chocolate Ecstasy cake and whipped cream.", dietary: "gf" },
      { name: "Coconut Cheesecake", desc: "Made with fresh cream and coconut milk in our almond flour crust. Topped with dark chocolate and shredded coconut.", dietary: "gf" },
      { name: "Coconut Cream Pie", desc: "Classic coconut custard filling in our almond crust.", dietary: "gf" },
      { name: "Dessert Orgy", desc: "A sampler platter of sweets to share." },
      { name: "Dulce de Leche Torte", desc: "Triple-layer dark chocolate cake with caramelized Valrhona white chocolate cream and a touch of rum." },
      { name: "Ecstasy Cake", desc: "Strong, dark chocolate cake, served with whipped cream. No whip makes it vegan!", dietary: "GF" },
      { name: "Gelato", desc: "Darkest Chocolate, Mint Chip, True Vanilla, Espresso, Coconut-Almond-Crunch, Salted Caramel" },
      { name: "Hot Fudge Sundae", desc: "True vanilla gelato in a pool of ganache. Topped with rich whipped cream and more ganache." },
      { name: "Sin Cake", desc: "Flourless cake made with ground organic almonds. Drizzled with dark chocolate ganache. Served warm.", dietary: "GF" },
      { name: "The Titanic", desc: "Espresso gelato sinking in a sea of espresso. (for here only)", dietary: "gf" },
      { name: "Tiramisu", desc: "Ladyfingers, mascarpone, espresso, and a touch of rum. Topped with chocolate, in a pool of espresso syrup." },
      { name: "Vanilla-Passion-Fruit Cheesecake", desc: "White chocolate-vanilla cheesecake glazed with passion fruit curd. Almond crust.", dietary: "gf" },
    ],
  },
  truffles: {
    name: "Truffles",
    description: "Handcrafted chocolate truffles (all GF)",
    items: [
      { name: "Bittersweet Truffle", desc: "Dark chocolate shell filled with dark chocolate mousse and rolled in cocoa." },
      { name: "Coconut Truffle", desc: "Coconut white chocolate mousse, covered in dark chocolate and topped with shredded coconut." },
      { name: "Dark Rose Truffle", desc: "Dark chocolate-rose mousse, in a dark chocolate shell." },
      { name: "Dozen Truffles", desc: "A selection of our handcrafted chocolate truffles." },
      { name: "Fresh Mint Truffle", desc: "White chocolate mint mousse, made with fresh mint leaves. In a dark chocolate-mint shell." },
      { name: "Hazelnut Truffle", desc: "Hazelnut milk chocolate mousse, in a hazelnut milk chocolate shell. Topped with chopped hazelnuts." },
      { name: "Mocha Truffle", desc: "Milk chocolate coffee mousse, in a milk chocolate shell." },
      { name: "White Rose Truffle", desc: "White chocolate rose-flavored mousse, covered in white chocolate." },
    ],
  },
  hotchocolates: {
    name: "Hot Chocolates",
    description: "Rich and indulgent",
    items: [
      { name: "Belga", desc: "Extremely rich & flavorful hazelnut chocolate from Belgium." },
      { name: "Bianca", desc: "Fragrant, top quality white chocolate. Rich, thick and sweet." },
      { name: "Coca", desc: "Rich, dark hot cocoa made with fragrant coconut milk." },
      { name: "Frida", desc: "Classic Mexican dark cocoa with cinnamon." },
      { name: "Fuego", desc: "Hot 'n' spicy dark cocoa, organic cinnamon, and chipotle." },
      { name: "Lena", desc: "Very creamy and smooth milk chocolate. Great for kids." },
      { name: "Pantoufle", desc: "Named for the invisible pet kangaroo in the movie Chocolat. Dark chocolate, milk chocolate and cardamon." },
      { name: "Sofia", desc: "Strong, full bodied, dark Italian hot cocoa for chocolate lovers." },
      { name: "Tres Chiles", desc: "Dark chocolate, milk chocolate and cacao with anchio, guajillo and chipotle chiles and smoked salt. Only slightly spicy." },
      { name: "Vianne", desc: "Named for the Chocolatier in the movie Chocolat. Dark cocoa, ginger juice, honey & cardamon." },
      { name: "Victoria", desc: "Columbian 70% bittersweet chocolate with extra cacao. Full-bodied." },
      { name: "Zenu", desc: "Extra-strong Colombian chocolate. Rich & fragrant. Made with water." },
    ],
  },
}

const categories = [
  { id: "lunch", name: "Lunch" },
  { id: "appetizers", name: "Appetizers" },
  { id: "salads", name: "Salads & Soups" },
  { id: "mains", name: "Main Courses" },
  { id: "desserts", name: "Desserts" },
  { id: "truffles", name: "Truffles" },
  { id: "hotchocolates", name: "Hot Chocolates" },
]

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("lunch")
  const currentMenu = menuData[activeCategory as keyof typeof menuData]

  return (
    <main className="min-h-screen bg-[#f5f1eb]">
      <SiteHeader />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1a1a1a] mb-6">
              The Menu
            </h1>
            <p className="text-base text-[#4a4a4a] leading-relaxed mb-4">
              Lunch Daily: Noon-4pm
            </p>
            <p className="text-base text-[#4a4a4a] leading-relaxed mb-8">
              Dinner Nightly: Sun-Thurs 5pm-9pm, Fri-Sat 5-10pm
            </p>
            <p className="text-sm text-[#8a8a8a]">
              Add $5 to include a house salad on the same plate.<br />
              (sp) Spicy · (gf) Gluten-Free · (v) Vegetarian · (vv) Vegan · (nts) Nuts
            </p>
          </div>
          <div className="relative aspect-[4/3] bg-white shadow-sm">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%205-1-26%20at%2011.36%20AM-x7eWeOWEbEsWzm72zhzfWLwidJ8pU4.jpg"
              alt="Chocolate Santa Cruz Lunch Menu"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Menu Navigation */}
      <section className="sticky top-0 bg-[#f5f1eb] border-y border-[#e0dcd6] z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <nav className="flex overflow-x-auto gap-8 py-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "text-[11px] font-medium tracking-[0.15em] uppercase whitespace-nowrap transition-colors",
                  activeCategory === cat.id
                    ? "text-[#1a1a1a]"
                    : "text-[#8a8a8a] hover:text-[#4a4a4a]"
                )}
              >
                {cat.name}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Menu Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="mb-12">
          <h2 className="text-[11px] font-bold tracking-[0.2em] text-[#1a1a1a] uppercase mb-2">
            {currentMenu.name}
          </h2>
          <p className="text-sm text-[#8a8a8a]">{currentMenu.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-10">
          {currentMenu.items.map((item, index) => (
            <div key={index} className="border-b border-[#e0dcd6] pb-6">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h3 className="text-base font-medium text-[#1a1a1a]">
                  {item.name}
                  {item.dietary && (
                    <span className="ml-2 text-xs font-normal text-[#8a8a8a]">
                      ({item.dietary})
                    </span>
                  )}
                </h3>
                {"price" in item && item.price && (
                  <span className="text-sm font-medium text-[#1a1a1a] whitespace-nowrap">
                    {item.price}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Truffles Feature Image */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="relative aspect-[21/9] w-full">
          <Image
            src="https://chocolatesantacruz.com/wp-content/uploads/2022/08/Dozen-Truffles--1024x862.jpeg"
            alt="Handcrafted chocolate truffles"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
