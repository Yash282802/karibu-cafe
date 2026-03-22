"use client";

import { motion } from "framer-motion";
import { Camera, Instagram, Heart } from "lucide-react";

const galleryImages = [
  { src: "/2.PNG", title: "Café Interior" },
  { src: "/3.PNG", title: "Cozy Corner" },
  { src: "/4.PNG", title: "Artisan Coffee" },
  { src: "/5.PNG", title: "Fresh Pastries" },
  { src: "/7.PNG", title: "Table Setting" },
  { src: "/8.PNG", title: "Morning Vibes" },
  { src: "/9.PNG", title: "Food Close-up" },
  { src: "/10.PNG", title: "Menu Highlights" },
  { src: "/11.PNG", title: "Signature Dishes" },
  { src: "/12.PNG", title: "Chef Special" },
  { src: "/13.PNG", title: "Dessert Bar" },
  { src: "/14.PNG", title: "Beverage Selection" },
  { src: "/15.PNG", title: "Evening Ambiance" },
  { src: "/16.PNG", title: "Outdoor Seating" },
  { src: "/Capture.PNG", title: "Special Moments" },
  { src: "/karibu.PNG", title: "Karibu Experience" },
  { src: "/image4.jpg", title: "Latest Update" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="relative py-16 bg-forest-800 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Camera className="w-10 h-10 mx-auto mb-4 text-amber-400" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Gallery
            </h1>
            <p className="text-forest-200 max-w-2xl mx-auto">
              A visual journey through Karibu's world of flavors, ambiance, and memorable moments
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-xl ${
                  index === 0 || index === 6 || index === 10 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className="aspect-square relative group cursor-pointer">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white font-medium">{image.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Instagram className="w-12 h-12 mx-auto mb-4 text-pink-500" />
            <h2 className="font-serif text-3xl font-bold text-forest-900 mb-4">
              Follow Us on Instagram
            </h2>
            <p className="text-gray-600 mb-6">
              Share your Karibu moments with <span className="text-pink-500 font-medium">#KaribuCafe</span> and get featured!
            </p>
            <a
              href="https://www.instagram.com/brewkaribu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              <Instagram className="w-5 h-5" />
              Follow @brewkaribu
            </a>
          </motion.div>
        </div>
      </section>

      {/* Customer Love */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-8 text-center shadow-sm">
            <Heart className="w-10 h-10 mx-auto mb-4 text-red-400" />
            <h3 className="font-serif text-2xl font-bold text-forest-900 mb-4">
              We Love Our Customers
            </h3>
            <p className="text-gray-600 max-w-xl mx-auto">
              Every photo tells a story. Thank you for being part of the Karibu family 
              and sharing your wonderful moments with us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
