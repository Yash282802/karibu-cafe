"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, Globe, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="relative py-24 bg-forest-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-40 h-40 border border-forest-700 rounded-full opacity-30" />
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-forest-700 rounded-full opacity-20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block bg-forest-700 text-forest-100 px-4 py-1 rounded-full text-sm mb-4">
              Our Story
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Karibu Cafe & Restaurant
            </h1>
            <p className="text-xl text-forest-200 leading-relaxed">
              <span className="text-forest-300 font-medium">Karibu</span> — a Swahili word 
              meaning <span className="italic">"welcome"</span>. It's more than a name; 
              it's our promise to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-forest-100 rounded-3xl aspect-square flex items-center justify-center">
                <span className="text-[10rem] opacity-30">☕</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-6">
                Our Philosophy
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At Karibu, we believe that <strong>food brings people together</strong>. 
                Every dish we serve is crafted with love, every cup of coffee is brewed 
                with care, and every moment at our café is designed to create memories.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We started with a simple vision: to create a space where international 
                flavors meet local warmth. From our wood-fired pizzas to our butter 
                chicken, from artisan espresso to traditional masala chai — there's 
                truly something for everyone.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Karibu isn't just a café; it's a community. A place where friends meet, 
                ideas spark, and every guest is welcomed like family.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              What We Stand For
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our values guide every decision we make, from sourcing ingredients to serving our guests
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Coffee className="w-8 h-8" />,
                title: "Quality First",
                description: "We source only the finest ingredients, from single-origin coffee beans to farm-fresh produce."
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Made with Love",
                description: "Every dish is prepared with passion and attention to detail by our skilled team."
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Global Menu",
                description: "A multi-cuisine menu that celebrates flavors from around the world while honoring local tastes."
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: "Memorable Moments",
                description: "We create experiences, not just meals. Every visit should leave you with a smile."
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-forest-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-forest-600">
                  {value.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-forest-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Our Journey
            </h2>
            <p className="text-forest-200">
              From a small dream to your favorite café
            </p>
          </motion.div>

          <div className="space-y-12">
            {[
              { year: "2020", event: "The Beginning", description: "Karibu opened its doors with a vision to create a unique dining experience." },
              { year: "2021", event: "Finding Our Voice", description: "Launched our signature blends and became known for artisan coffee." },
              { year: "2022", event: "Expanding Horizons", description: "Added wood-fired oven and introduced our famous pizzas and pasta." },
              { year: "2023", event: "Community Hub", description: "Became the go-to spot for remote workers, students, and families." },
              { year: "2024", event: "Growing Together", description: "Serving thousands of happy guests and counting..." }
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-forest-400 font-bold text-lg">{milestone.year}</span>
                </div>
                <div className="relative pl-6 border-l-2 border-forest-700">
                  <div className="absolute -left-2 top-1 w-4 h-4 bg-forest-400 rounded-full" />
                  <h3 className="font-serif text-xl font-semibold mb-1">{milestone.event}</h3>
                  <p className="text-forest-200">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Come Experience Karibu
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Words can only tell so much. The best way to understand who we are is to visit us. 
              We promise a warm welcome and an unforgettable experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/menu" className="inline-flex items-center justify-center gap-2 bg-forest-600 text-white px-8 py-4 rounded-full hover:bg-forest-700 transition-colors">
                Explore Our Menu
              </a>
              <a href="/booking" className="inline-flex items-center justify-center gap-2 bg-white text-forest-700 px-8 py-4 rounded-full border border-forest-200 hover:bg-forest-50 transition-colors">
                Book a Table
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
