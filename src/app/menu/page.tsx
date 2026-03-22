"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, Plus, Minus, ShoppingBag, Star, Flame } from "lucide-react";
import { categories, menuItems, getItemsByCategory, searchItems } from "@/data/menu";
import { useCart, MenuItem } from "@/components/CartProvider";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("hot-brew");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});
  const { cartItems, addToCart, updateQuantity, removeFromCart, totalPrice } = useCart();

  const filteredItems = searchQuery 
    ? searchItems(searchQuery)
    : getItemsByCategory(activeCategory);

  const displayItems = vegOnly 
    ? filteredItems.filter(item => item.isVeg)
    : filteredItems;

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const category of categories) {
        const element = categoryRefs.current[category.id];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveCategory(category.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    setSearchQuery("");
    const element = categoryRefs.current[categoryId];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Sticky Header */}
      <div className="sticky top-16 md:top-20 z-40 bg-cream/95 backdrop-blur-md border-b border-forest-100">
        {/* Search Bar */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-forest-100 focus:border-forest-400 focus:ring-2 focus:ring-forest-100 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border transition-all ${
                showFilters || vegOnly
                  ? "bg-forest-600 text-white border-forest-600"
                  : "bg-white border-forest-100 hover:border-forest-300"
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="relative p-3 rounded-xl bg-forest-600 text-white"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center cart-badge">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={vegOnly}
                      onChange={(e) => setVegOnly(e.target.checked)}
                      className="w-5 h-5 rounded border-forest-300 text-forest-600 focus:ring-forest-500"
                    />
                    <span className="text-sm font-medium">Veg Only</span>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Tabs */}
        <div className="max-w-7xl mx-auto px-4 pb-3 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 min-w-max">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`category-tab px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? "bg-forest-600 text-white"
                    : "text-gray-600 hover:text-forest-600"
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {searchQuery ? (
          <div id="order">
            <h2 className="font-serif text-2xl font-bold text-forest-900 mb-6">
              Search Results for "{searchQuery}"
            </h2>
            {displayItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No items found. Try a different search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        ) : (
          categories.map((category) => {
            const categoryItems = getItemsByCategory(category.id);
            if (categoryItems.length === 0) return null;
            
            return (
              <section
                key={category.id}
                id={category.id}
                ref={(el) => { categoryRefs.current[category.id] = el; }}
                className="mb-12"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-forest-900">
                      {category.name}
                    </h2>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryItems.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold">Your Order</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">Your cart is empty</p>
                    <button
                      onClick={() => setShowCart(false)}
                      className="mt-4 text-forest-600 font-medium"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="flex-1">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-gray-500">₹{item.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-forest-600 text-white flex items-center justify-center hover:bg-forest-700"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex justify-between mb-4">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-bold text-lg">₹{totalPrice}</span>
                  </div>
                  <button className="w-full bg-forest-600 text-white py-4 rounded-xl font-medium hover:bg-forest-700 transition-colors">
                    Proceed to Checkout
                  </button>
                  <p className="text-xs text-gray-500 text-center mt-3">
                    20 min preparation time • GST extra
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  const [showAdded, setShowAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(item);
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 1500);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all menu-item-hover"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
            <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
          {item.tags?.includes("spicy") && (
            <Flame className="w-4 h-4 text-red-500" />
          )}
        </div>
        <div className="flex gap-1">
          {item.tags?.includes("bestseller") && (
            <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3" />
              Top
            </span>
          )}
          {item.tags?.includes("vegan") && (
            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
              Vegan
            </span>
          )}
        </div>
      </div>

      <h3 className="font-serif text-lg font-semibold text-forest-800 mb-1">
        {item.name}
      </h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {item.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="font-bold text-forest-700 text-lg">₹{item.price}</span>
        <button
          onClick={handleAddToCart}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            showAdded
              ? "bg-green-500 text-white"
              : "bg-forest-100 text-forest-700 hover:bg-forest-200"
          }`}
        >
          {showAdded ? "Added!" : <><Plus className="w-4 h-4 inline" /> Add</>}
        </button>
      </div>
    </motion.div>
  );
}
