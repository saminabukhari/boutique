"use client";
import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function Page() {
  /* -------------------- STATE -------------------- */
  const [cart, setCart] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    chest: "",
    waist: "",
    length: "",
    fabric: "",
    notes: "",
  });

  /* -------------------- DATA -------------------- */
  const products: Product[] = [
    { id: 1, name: "Bridal Pearl Lehenga", price: 320, image: "https://images.unsplash.com/photo-1520975867597-0f1e2d0b7b92" },
    { id: 2, name: "Pastel Party Gown", price: 210, image: "https://images.unsplash.com/photo-1542060748-10c28b62716f" },
    { id: 3, name: "Luxury Lawn Suit", price: 120, image: "https://images.unsplash.com/photo-1519741497674-611481863552" },
    { id: 4, name: "Kids Festive Dress", price: 90, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7" },
    { id: 5, name: "Embroidered Bridal Maxi", price: 350, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956" },
    { id: 6, name: "Soft Pink Party Wear", price: 200, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
    { id: 7, name: "Elegant Casual Dress", price: 110, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d" },
    { id: 8, name: "New Arrival Designer Suit", price: 180, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  ];

  /* -------------------- FUNCTIONS -------------------- */
  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const toggleWishlist = (id: number) => {
    setWishlist(
      wishlist.includes(id)
        ? wishlist.filter((w) => w !== id)
        : [...wishlist, id]
    );
  };

  /* -------------------- UI -------------------- */
  return (
    <main className="bg-[#f8f6f3] text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-serif tracking-wide">Bukhari Boutique</h1>
          <ul className="hidden lg:flex gap-6 text-sm font-medium">
            {["Home","Collections","New Arrivals","Bridal","Party Wear","Custom Order","Size Guide","Lookbook","About","Reviews","Contact","Cart"].map(link=>(
              <li key={link} className="hover:text-pink-500 cursor-pointer">{link}</li>
            ))}
          </ul>
          <span className="text-sm">Cart ({cart.length})</span>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative h-[90vh] flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
          alt="Fashion Model"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative bg-white/70 p-10 rounded-xl max-w-xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Luxury Fashion Redefined
          </h2>
          <p className="mb-6 text-gray-600">
            Elegant bridal & designer wear crafted with love
          </p>
          <button className="px-6 py-3 bg-pink-300 hover:bg-pink-400 text-white rounded-full">
            Shop Collection
          </button>
        </div>
      </section>

      {/* ================= COLLECTIONS ================= */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-serif text-center mb-10">Collections</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {["Bridal","Party Wear","Casual","Kids","New Arrivals"].map(c=>(
            <div key={c} className="bg-white rounded-xl p-4 text-center shadow hover:shadow-lg transition">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
                alt={c}
                className="h-40 w-full object-cover rounded-lg mb-3"
              />
              <p className="font-medium">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="bg-[#f1ede8] py-16 px-4">
        <h3 className="text-3xl font-serif text-center mb-10">Featured Designs</h3>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p=>(
            <div key={p.id} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition">
              <img src={p.image} alt={p.name} className="h-56 w-full object-cover"/>
              <div className="p-4 space-y-2">
                <h4 className="font-medium">{p.name}</h4>
                <p className="text-sm">${p.price}</p>
                <p className="text-xs text-gray-500">Sizes: S M L XL</p>
                <div className="flex gap-2">
                  <button onClick={()=>addToCart(p)} className="flex-1 bg-pink-300 text-white text-sm py-2 rounded">
                    Add to Cart
                  </button>
                  <button onClick={()=>toggleWishlist(p.id)} className="px-3 border rounded text-sm">
                    {wishlist.includes(p.id) ? "♥" : "♡"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOM ORDER ================= */}
      <section className="max-w-5xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-serif text-center mb-8">Custom Stitching</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <form className="space-y-4 bg-white p-6 rounded-xl shadow">
            {Object.keys(form).map((key)=>(
              <input
                key={key}
                placeholder={key.toUpperCase()}
                className="w-full border p-2 rounded"
                value={(form as any)[key]}
                onChange={(e)=>setForm({...form,[key]:e.target.value})}
              />
            ))}
          </form>
          <img
            src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92"
            alt="Measurement Guide"
            className="rounded-xl object-cover"
          />
        </div>
      </section>

      {/* ================= ABOUT DESIGNER ================= */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <img src="/bukhqari.jpeg" className="rounded-xl" alt="Designer"/>
          <div>
            <h3 className="text-3xl font-serif mb-4">About the Designer</h3>
            <p className="text-gray-600 leading-relaxed">
              Samina Bukhari is a fashion designer known for luxury bridal and
              feminine silhouettes inspired by timeless elegance and modern grace.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#e8e3dd] py-8 text-center text-sm">
        <p className="font-medium">Bukhari Boutique</p>
        <p className="text-gray-600">© 2026 All Rights Reserved</p>
      </footer>

    </main>
  );
}
