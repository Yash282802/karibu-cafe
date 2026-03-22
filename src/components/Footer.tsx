"use client";

import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Clock, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src="/logo.svg" alt="Karibu" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-forest-200 mb-4 max-w-md">
              Experience the warmth of Swahili hospitality at Karibu Café. 
              Where every cup tells a story and every dish brings people together.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/p/Karibu-Cafe-and-restaurant-61578051474350/" target="_blank" rel="noopener noreferrer" className="hover:text-forest-300 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/brewkaribu/" target="_blank" rel="noopener noreferrer" className="hover:text-forest-300 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/917984312146?text=Hi%20Karibu%20Cafe!" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/menu" className="text-forest-200 hover:text-white transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-forest-200 hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-forest-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-forest-200 hover:text-white transition-colors">
                  Book a Table
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-forest-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-forest-200">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1 text-green-400" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Karibu+Cafe+Laxmipura+Ankodiya+Vadodara+Gujarat+391330" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  3rd Shot By Strokess, opp. Eclipse Sports 2,<br />
                  Laxmipura, Ankodiya,<br />
                  Vadodara, Gujarat 391330
                </a>
              </li>
              <li className="flex items-center gap-2 text-forest-200">
                <Phone className="w-4 h-4 flex-shrink-0 text-green-400" />
                <a href="tel:+917984312146" className="hover:text-white">+91 79843 12146</a>
              </li>
              <li className="flex items-center gap-2 text-forest-200">
                <Clock className="w-4 h-4 flex-shrink-0 text-green-400" />
                <span>8 AM - 10 PM Daily</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-forest-700 mt-8 pt-8 text-center text-forest-300">
          <p>© 2024 Karibu Café & Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
