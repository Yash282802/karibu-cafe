"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Coffee, UtensilsCrossed, Star, MapPin, Clock, Leaf, Pizza } from "lucide-react";
import { getBestsellers, categories } from "@/data/menu";

export default function HomePage() {
  const bestsellers = getBestsellers().slice(0, 4);
  const featuredCategories = categories.slice(0, 8);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-forest-50 via-cream to-forest-100 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 px-4 py-2 rounded-full mb-6">
              <Coffee className="w-4 h-4" />
              <span className="text-sm font-medium">Est. 2020 • Premium Café</span>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-forest-900 mb-6">
              Welcome to <span className="text-forest-600">Karibu</span>
            </h1>

            <p className="text-lg md:text-xl text-forest-700 mb-4 font-light">
              There's Something for Everyone
            </p>

            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              Experience the warmth of Swahili hospitality with artisan coffee, 
              wood-fired pizzas, fresh pasta, and global cuisine.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-forest-600 text-white px-8 py-4 rounded-full hover:bg-forest-700 transition-all hover:shadow-lg font-medium"
              >
                View Full Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 border-2 border-forest-600 text-forest-700 px-8 py-4 rounded-full hover:bg-forest-50 transition-all font-medium"
              >
                <UtensilsCrossed className="w-5 h-5" />
                Book a Table
              </Link>
            </div>

            <div className="flex justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-forest-600" />
                <span>Downtown</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-forest-600" />
                <span>8AM – 10PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>4.8 Rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Explore Our Menu
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From artisan coffee to wood-fired pizzas, discover dishes crafted with passion
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {featuredCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/menu#${category.id}`}
                  className="block bg-cream p-6 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1 text-center group"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-serif text-base font-semibold text-forest-800 group-hover:text-forest-600 transition-colors">
                    {category.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-forest-600 hover:text-forest-700 font-medium"
            >
              View All Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Customer Favorites
            </h2>
            <p className="text-gray-600">Our most loved dishes</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
              >
                <div className="bg-forest-50 rounded-xl h-32 flex items-center justify-center mb-4">
                  <span className="text-5xl opacity-40">{categories.find(c => c.id === item.category)?.icon}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  {item.tags?.includes("bestseller") && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Bestseller
                    </span>
                  )}
                  <span className={`text-xs px-2 py-1 rounded ${item.isVeg ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-forest-800 mb-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-forest-700">₹{item.price}</span>
                  <Link
                    href="/menu"
                    className="text-sm bg-forest-100 text-forest-700 px-3 py-1 rounded-full hover:bg-forest-200 transition-colors"
                  >
                    Add +
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-forest-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              A Space Designed for <span className="text-amber-400">Moments</span>
            </h2>
            <p className="text-forest-200 mb-8 max-w-2xl mx-auto">
              Step into Karibu and discover a warm, inviting atmosphere where every corner 
              tells a story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 text-white px-8 py-4 rounded-full hover:bg-amber-600 transition-all font-medium"
              >
                Book a Table
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all font-medium"
              >
                Order Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
