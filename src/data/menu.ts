import { MenuItem } from "@/components/CartProvider";

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  { id: "hot-brew", name: "Hot Brew", icon: "☕", description: "Classic hot coffee selections" },
  { id: "artisan-coffee", name: "Artisan Coffee", icon: "🎨", description: "Specialty coffee crafted with care" },
  { id: "cold-coffee", name: "Cold Coffee", icon: "🧊", description: "Refreshing cold brews" },
  { id: "mocktails", name: "Mocktails", icon: "🍹", description: "Alcohol-free creative drinks" },
  { id: "juices", name: "Juices", icon: "🍊", description: "Freshly squeezed juices" },
  { id: "shakes", name: "Shakes", icon: "🥛", description: "Creamy milkshakes" },
  { id: "tea", name: "Tea", icon: "🍵", description: "Premium tea selections" },
  { id: "salads", name: "Salads", icon: "🥗", description: "Fresh garden salads" },
  { id: "sandwiches", name: "Sandwiches", icon: "🥪", description: "Toasted sandwiches" },
  { id: "wraps", name: "Wraps", icon: "🌯", description: "Fresh wraps & rolls" },
  { id: "burgers", name: "Burgers", icon: "🍔", description: "Gourmet burgers" },
  { id: "starters", name: "Starters", icon: "🍤", description: "Appetizers & small plates" },
  { id: "open-toast", name: "Open Toast", icon: "🍞", description: "Artisan open-faced toasts" },
  { id: "rice-bowls", name: "Rice Bowls", icon: "🍚", description: "Flavorful rice bowl meals" },
  { id: "pasta", name: "Pasta", icon: "🍝", description: "Fresh Italian pasta" },
  { id: "pizza", name: "Pizza", icon: "🍕", description: "Wood-fired pizzas" },
  { id: "tandoor", name: "Tandoor", icon: "🔥", description: "Tandoor specialties" },
  { id: "north-indian", name: "North Indian", icon: "🍛", description: "Classic North Indian dishes" },
  { id: "roti-rice", name: "Roti & Rice", icon: "🫓", description: "Indian bread & rice" },
  { id: "eggs", name: "Eggs", icon: "🥚", description: "Egg preparations" },
];

export const menuItems: MenuItem[] = [
  // Hot Brew
  { id: "hb-1", name: "Espresso", description: "Rich, bold single shot espresso", price: 120, category: "hot-brew", tags: ["bestseller"], isVeg: true },
  { id: "hb-2", name: "Double Espresso", description: "Double shot of pure espresso", price: 180, category: "hot-brew", tags: [], isVeg: true },
  { id: "hb-3", name: "Americano", description: "Espresso with hot water", price: 150, category: "hot-brew", tags: [], isVeg: true },
  { id: "hb-4", name: "Cappuccino", description: "Espresso with steamed milk foam", price: 180, category: "hot-brew", tags: ["bestseller"], isVeg: true },
  { id: "hb-5", name: "Café Latte", description: "Smooth espresso with velvety milk", price: 200, category: "hot-brew", tags: [], isVeg: true },
  { id: "hb-6", name: "Flat White", description: "Ristretto with microfoam", price: 220, category: "hot-brew", tags: [], isVeg: true },
  { id: "hb-7", name: "Mocha", description: "Espresso with chocolate & milk", price: 220, category: "hot-brew", tags: [], isVeg: true },
  { id: "hb-8", name: "Macchiato", description: "Espresso marked with foam", price: 160, category: "hot-brew", tags: [], isVeg: true },

  // Artisan Coffee
  { id: "ac-1", name: "Signature Karibu Blend", description: "Our house special blend", price: 250, category: "artisan-coffee", tags: ["bestseller"], isVeg: true },
  { id: "ac-2", name: "Honey Process Single Origin", description: "Ethiopian beans with honey notes", price: 280, category: "artisan-coffee", tags: [], isVeg: true },
  { id: "ac-3", name: "Vanilla Bean Latte", description: "Latte with Madagascar vanilla", price: 250, category: "artisan-coffee", tags: [], isVeg: true },
  { id: "ac-4", name: "Caramel Macchiato", description: "Espresso with caramel drizzle", price: 260, category: "artisan-coffee", tags: [], isVeg: true },
  { id: "ac-5", name: "Hazelnut Cappuccino", description: "Cappuccino with hazelnut syrup", price: 240, category: "artisan-coffee", tags: [], isVeg: true },
  { id: "ac-6", name: "Spanish Latte", description: "Condensed milk espresso", price: 230, category: "artisan-coffee", tags: [], isVeg: true },
  { id: "ac-7", name: "Affogato", description: "Espresso over vanilla ice cream", price: 200, category: "artisan-coffee", tags: ["bestseller"], isVeg: true },

  // Cold Coffee
  { id: "cc-1", name: "Iced Latte", description: "Chilled espresso with cold milk", price: 220, category: "cold-coffee", tags: ["bestseller"], isVeg: true },
  { id: "cc-2", name: "Iced Americano", description: "Espresso over ice with water", price: 200, category: "cold-coffee", tags: [], isVeg: true },
  { id: "cc-3", name: "Cold Brew", description: "18-hour steeped cold coffee", price: 240, category: "cold-coffee", tags: [], isVeg: true },
  { id: "cc-4", name: "Nitro Cold Brew", description: "Nitrogen-infused cold brew", price: 280, category: "cold-coffee", tags: [], isVeg: true },
  { id: "cc-5", name: "Iced Mocha", description: "Chilled chocolate espresso", price: 250, category: "cold-coffee", tags: [], isVeg: true },
  { id: "cc-6", name: "Frappe", description: "Blended iced coffee", price: 260, category: "cold-coffee", tags: [], isVeg: true },

  // Mocktails
  { id: "mc-1", name: "Virgin Mojito", description: "Fresh mint, lime & soda", price: 180, category: "mocktails", tags: ["bestseller"], isVeg: true },
  { id: "mc-2", name: "Sunset Spritz", description: "Orange, cranberry & sparkling water", price: 200, category: "mocktails", tags: [], isVeg: true },
  { id: "mc-3", name: "Berry Blast", description: "Mixed berries with sparkling water", price: 220, category: "mocktails", tags: [], isVeg: true },
  { id: "mc-4", name: "Cucumber Cooler", description: "Cucumber, mint & lime", price: 190, category: "mocktails", tags: [], isVeg: true },
  { id: "mc-5", name: "Tropical Paradise", description: "Mango, pineapple & coconut", price: 230, category: "mocktails", tags: [], isVeg: true },
  { id: "mc-6", name: "Passion Fruit Fizz", description: "Fresh passion fruit & soda", price: 210, category: "mocktails", tags: [], isVeg: true },

  // Juices
  { id: "jc-1", name: "Fresh Orange Juice", description: "Freshly squeezed oranges", price: 150, category: "juices", tags: ["bestseller"], isVeg: true },
  { id: "jc-2", name: "Green Detox", description: "Spinach, cucumber, celery & apple", price: 180, category: "juices", tags: ["vegan"], isVeg: true },
  { id: "jc-3", name: "Mango Smoothie", description: "Fresh mangoes blended", price: 170, category: "juices", tags: [], isVeg: true },
  { id: "jc-4", name: "Berry Blast Smoothie", description: "Mixed berries smoothie", price: 190, category: "juices", tags: [], isVeg: true },
  { id: "jc-5", name: "Fresh Lime Soda", description: "Lime with sparkling soda", price: 100, category: "juices", tags: ["bestseller"], isVeg: true },
  { id: "jc-6", name: "Watermelon Refresh", description: "Fresh watermelon juice", price: 140, category: "juices", tags: ["vegan"], isVeg: true },

  // Shakes
  { id: "sh-1", name: "Chocolate Shake", description: "Rich Belgian chocolate shake", price: 200, category: "shakes", tags: ["bestseller"], isVeg: true },
  { id: "sh-2", name: "Vanilla Dream", description: "Classic vanilla bean shake", price: 190, category: "shakes", tags: [], isVeg: true },
  { id: "sh-3", name: "Strawberry Shake", description: "Fresh strawberry shake", price: 200, category: "shakes", tags: [], isVeg: true },
  { id: "sh-4", name: "Oreo Shake", description: "Cookies & cream shake", price: 220, category: "shakes", tags: [], isVeg: true },
  { id: "sh-5", name: "Butterscotch Shake", description: "Caramel butterscotch shake", price: 210, category: "shakes", tags: [], isVeg: true },
  { id: "sh-6", name: "Nutella Shake", description: "Hazelnut chocolate shake", price: 240, category: "shakes", tags: [], isVeg: true },

  // Tea
  { id: "te-1", name: "Masala Chai", description: "Traditional spiced Indian tea", price: 80, category: "tea", tags: ["bestseller"], isVeg: true },
  { id: "te-2", name: "Green Tea", description: "Premium Japanese green tea", price: 120, category: "tea", tags: [], isVeg: true },
  { id: "te-3", name: "Earl Grey", description: "Bergamot infused black tea", price: 130, category: "tea", tags: [], isVeg: true },
  { id: "te-4", name: "Assam Chai", description: "Strong Assam milk tea", price: 90, category: "tea", tags: [], isVeg: true },
  { id: "te-5", name: "Mint Tea", description: "Fresh mint leaves tea", price: 110, category: "tea", tags: [], isVeg: true },
  { id: "te-6", name: "Rose Tea", description: "Dried rose petals tea", price: 120, category: "tea", tags: [], isVeg: true },

  // Salads
  { id: "sa-1", name: "Caesar Salad", description: "Romaine, parmesan & croutons", price: 280, category: "salads", tags: ["bestseller"], isVeg: false },
  { id: "sa-2", name: "Greek Salad", description: "Feta, olives & cucumber", price: 300, category: "salads", tags: [], isVeg: false },
  { id: "sa-3", name: "Garden Fresh", description: "Seasonal greens & vegetables", price: 250, category: "salads", tags: ["vegan"], isVeg: true },
  { id: "sa-4", name: "Chicken Tikka Salad", description: "Grilled chicken on fresh greens", price: 350, category: "salads", tags: [], isVeg: false },
  { id: "sa-5", name: "Quinoa Power Bowl", description: "Quinoa, avocado & seeds", price: 320, category: "salads", tags: ["vegan", "bestseller"], isVeg: true },
  { id: "sa-6", name: "Asian Sesame Salad", description: "Crunchy vegetables & sesame", price: 270, category: "salads", tags: [], isVeg: true },

  // Sandwiches
  { id: "sw-1", name: "Grilled Cheese", description: "Melted cheese on toasted bread", price: 200, category: "sandwiches", tags: ["bestseller"], isVeg: true },
  { id: "sw-2", name: "Chicken Club", description: "Triple-decker with bacon & chicken", price: 320, category: "sandwiches", tags: [], isVeg: false },
  { id: "sw-3", name: "Veggie Supreme", description: "Grilled vegetables & pesto", price: 260, category: "sandwiches", tags: ["vegan"], isVeg: true },
  { id: "sw-4", name: "Turkey & Avocado", description: "Sliced turkey with avocado", price: 340, category: "sandwiches", tags: [], isVeg: false },
  { id: "sw-5", name: "Paneer Tikka Sandwich", description: "Indian spiced paneer filling", price: 280, category: "sandwiches", tags: [], isVeg: true },
  { id: "sw-6", name: "BLT", description: "Bacon, lettuce & tomato", price: 290, category: "sandwiches", tags: [], isVeg: false },

  // Wraps
  { id: "wr-1", name: "Chicken Shawarma Wrap", description: "Spiced chicken with garlic sauce", price: 300, category: "wraps", tags: ["bestseller"], isVeg: false },
  { id: "wr-2", name: "Falafel Wrap", description: "Crispy falafel & tahini", price: 260, category: "wraps", tags: ["vegan"], isVeg: true },
  { id: "wr-3", name: "Mexican Wrap", description: "Beans, corn & salsa", price: 270, category: "wraps", tags: [], isVeg: true },
  { id: "wr-4", name: "Grilled Paneer Wrap", description: "Tandoori paneer with chutney", price: 290, category: "wraps", tags: [], isVeg: true },
  { id: "wr-5", name: "Tuna Salad Wrap", description: "Classic tuna with greens", price: 310, category: "wraps", tags: [], isVeg: false },
  { id: "wr-6", name: "Mediterranean Wrap", description: "Hummus, feta & vegetables", price: 280, category: "wraps", tags: [], isVeg: true },

  // Burgers
  { id: "bg-1", name: "Classic Cheeseburger", description: "Angus beef with cheddar", price: 380, category: "burgers", tags: ["bestseller"], isVeg: false },
  { id: "bg-2", name: "Veggie Burger", description: "Plant-based patty & fresh veggies", price: 320, category: "burgers", tags: ["vegan"], isVeg: true },
  { id: "bg-3", name: "Chicken Burger", description: "Crispy or grilled chicken", price: 350, category: "burgers", tags: [], isVeg: false },
  { id: "bg-4", name: "BBQ Bacon Burger", description: "Beef with bacon & BBQ sauce", price: 420, category: "burgers", tags: [], isVeg: false },
  { id: "bg-5", name: "Mushroom Swiss Burger", description: "Sautéed mushrooms & swiss cheese", price: 400, category: "burgers", tags: [], isVeg: false },
  { id: "bg-6", name: "Spicy Jalapeño Burger", description: "With jalapeños & pepper jack", price: 390, category: "burgers", tags: ["spicy"], isVeg: false },

  // Starters
  { id: "st-1", name: "Garlic Bread", description: "Toasted with garlic butter", price: 180, category: "starters", tags: ["bestseller"], isVeg: true },
  { id: "st-2", name: "Chicken Wings", description: "Buffalo or BBQ style", price: 350, category: "starters", tags: [], isVeg: false },
  { id: "st-3", name: "Nachos Supreme", description: "Loaded with cheese & toppings", price: 320, category: "starters", tags: [], isVeg: true },
  { id: "st-4", name: "Samosa Platter", description: "Crispy samosas with chutneys", price: 220, category: "starters", tags: ["vegan"], isVeg: true },
  { id: "st-5", name: "Paneer Tikka", description: "Tandoor-grilled paneer cubes", price: 300, category: "starters", tags: [], isVeg: true },
  { id: "st-6", name: "Fish Fingers", description: "Crispy battered fish strips", price: 380, category: "starters", tags: [], isVeg: false },
  { id: "st-7", name: "Spring Rolls", description: "Crispy vegetable rolls", price: 200, category: "starters", tags: ["vegan"], isVeg: true },
  { id: "st-8", name: "Mozzarella Sticks", description: "Fried cheese with marinara", price: 280, category: "starters", tags: [], isVeg: true },

  // Open Toast
  { id: "ot-1", name: "Avocado Toast", description: "Smashed avocado & poached egg", price: 320, category: "open-toast", tags: ["bestseller"], isVeg: true },
  { id: "ot-2", name: "Caprese Toast", description: "Tomato, mozzarella & basil", price: 300, category: "open-toast", tags: [], isVeg: true },
  { id: "ot-3", name: "Mushroom & Ricotta", description: "Sautéed mushrooms & herbs", price: 340, category: "open-toast", tags: [], isVeg: true },
  { id: "ot-4", name: "Smoked Salmon Toast", description: "Cream cheese & smoked salmon", price: 400, category: "open-toast", tags: [], isVeg: false },
  { id: "ot-5", name: "Hummus & Falafel Toast", description: "Hummus with crispy falafel", price: 290, category: "open-toast", tags: ["vegan"], isVeg: true },

  // Rice Bowls
  { id: "rb-1", name: "Buddha Bowl", description: "Quinoa, veggies & tahini", price: 350, category: "rice-bowls", tags: ["vegan", "bestseller"], isVeg: true },
  { id: "rb-2", name: "Teriyaki Chicken Bowl", description: "Grilled chicken with teriyaki", price: 380, category: "rice-bowls", tags: [], isVeg: false },
  { id: "rb-3", name: "Mexican Burrito Bowl", description: "Rice, beans & fresh salsa", price: 340, category: "rice-bowls", tags: [], isVeg: true },
  { id: "rb-4", name: "Mediterranean Bowl", description: "Falafel, hummus & tabbouleh", price: 360, category: "rice-bowls", tags: [], isVeg: true },
  { id: "rb-5", name: "Korean BBQ Bowl", description: "Marinated beef with kimchi", price: 420, category: "rice-bowls", tags: [], isVeg: false },

  // Pasta
  { id: "pa-1", name: "Spaghetti Carbonara", description: "Creamy egg & bacon pasta", price: 380, category: "pasta", tags: ["bestseller"], isVeg: false },
  { id: "pa-2", name: "Penne Arrabiata", description: "Spicy tomato sauce", price: 320, category: "pasta", tags: ["spicy"], isVeg: true },
  { id: "pa-3", name: "Fettuccine Alfredo", description: "Rich cream & parmesan sauce", price: 400, category: "pasta", tags: [], isVeg: true },
  { id: "pa-4", name: "Pasta Primavera", description: "Fresh vegetables & basil", price: 350, category: "pasta", tags: ["vegan"], isVeg: true },
  { id: "pa-5", name: "Lasagna", description: "Layers of pasta & meat sauce", price: 420, category: "pasta", tags: [], isVeg: false },
  { id: "pa-6", name: "Mushroom Risotto", description: "Creamy arborio rice with mushrooms", price: 380, category: "pasta", tags: [], isVeg: true },

  // Pizza
  { id: "pz-1", name: "Margherita", description: "Fresh tomatoes, mozzarella & basil", price: 450, category: "pizza", tags: ["bestseller"], isVeg: true },
  { id: "pz-2", name: "Pepperoni", description: "Classic pepperoni & cheese", price: 520, category: "pizza", tags: [], isVeg: false },
  { id: "pz-3", name: "BBQ Chicken", description: "Grilled chicken with BBQ sauce", price: 550, category: "pizza", tags: [], isVeg: false },
  { id: "pz-4", name: "Veggie Supreme", description: "Loaded with fresh vegetables", price: 480, category: "pizza", tags: ["vegan"], isVeg: true },
  { id: "pz-5", name: "Four Cheese", description: "Mozzarella, parmesan, feta & gorgonzola", price: 520, category: "pizza", tags: [], isVeg: true },
  { id: "pz-6", name: "Meat Lovers", description: "Pepperoni, sausage, bacon & ham", price: 620, category: "pizza", tags: [], isVeg: false },
  { id: "pz-7", name: "Tandoori Paneer", description: "Indian spiced paneer & onions", price: 500, category: "pizza", tags: [], isVeg: true },
  { id: "pz-8", name: "Karibu Special", description: "Our signature creation", price: 580, category: "pizza", tags: ["bestseller"], isVeg: false },

  // Tandoor
  { id: "td-1", name: "Tandoori Chicken", description: "Yogurt-marinated grilled chicken", price: 420, category: "tandoor", tags: ["bestseller"], isVeg: false },
  { id: "td-2", name: "Paneer Tikka", description: "Grilled paneer cubes", price: 380, category: "tandoor", tags: [], isVeg: true },
  { id: "td-3", name: "Seekh Kebab", description: "Minced lamb kebabs", price: 450, category: "tandoor", tags: [], isVeg: false },
  { id: "td-4", name: "Naan Basket", description: "Assorted Indian breads", price: 200, category: "tandoor", tags: [], isVeg: true },
  { id: "td-5", name: "Tandoori Broccoli", description: "Grilled spiced broccoli", price: 280, category: "tandoor", tags: ["vegan"], isVeg: true },
  { id: "td-6", name: "Lamb Chops", description: "Tender tandoor-grilled lamb", price: 520, category: "tandoor", tags: [], isVeg: false },

  // North Indian
  { id: "ni-1", name: "Butter Chicken", description: "Creamy tomato curry", price: 420, category: "north-indian", tags: ["bestseller"], isVeg: false },
  { id: "ni-2", name: "Dal Makhani", description: "Black lentils in butter sauce", price: 320, category: "north-indian", tags: ["bestseller"], isVeg: true },
  { id: "ni-3", name: "Palak Paneer", description: "Spinach curry with paneer", price: 380, category: "north-indian", tags: [], isVeg: true },
  { id: "ni-4", name: "Chicken Tikka Masala", description: "Grilled chicken in spiced curry", price: 440, category: "north-indian", tags: [], isVeg: false },
  { id: "ni-5", name: "Shahi Paneer", description: "Royal paneer in cream sauce", price: 400, category: "north-indian", tags: [], isVeg: true },
  { id: "ni-6", name: "Rogan Josh", description: "Lamb in aromatic spices", price: 480, category: "north-indian", tags: [], isVeg: false },

  // Roti & Rice
  { id: "rr-1", name: "Butter Naan", description: "Soft leavened bread with butter", price: 60, category: "roti-rice", tags: ["bestseller"], isVeg: true },
  { id: "rr-2", name: "Garlic Naan", description: "Naan with garlic butter", price: 80, category: "roti-rice", tags: [], isVeg: true },
  { id: "rr-3", name: "Steamed Basmati Rice", description: "Fragrant long-grain rice", price: 150, category: "roti-rice", tags: [], isVeg: true },
  { id: "rr-4", name: "Jeera Rice", description: "Rice with cumin seeds", price: 180, category: "roti-rice", tags: [], isVeg: true },
  { id: "rr-5", name: "Dal Tadka", description: "Yellow lentils with tempered spices", price: 220, category: "roti-rice", tags: ["vegan", "bestseller"], isVeg: true },
  { id: "rr-6", name: "Mushroom Fried Rice", description: "Wok-tossed rice with mushrooms", price: 280, category: "roti-rice", tags: [], isVeg: true },

  // Eggs
  { id: "eg-1", name: "Scrambled Eggs", description: "Fluffy scrambled on toast", price: 180, category: "eggs", tags: ["bestseller"], isVeg: true },
  { id: "eg-2", name: "Poached Eggs", description: "On toast with hollandaise", price: 220, category: "eggs", tags: [], isVeg: true },
  { id: "eg-3", name: "Eggs Benedict", description: "Poached eggs with ham & hollandaise", price: 320, category: "eggs", tags: [], isVeg: false },
  { id: "eg-4", name: "Omelette", description: "Three-egg omelette with fillings", price: 200, category: "eggs", tags: [], isVeg: true },
  { id: "eg-5", name: "Shakshuka", description: "Poached eggs in spiced tomato", price: 260, category: "eggs", tags: ["spicy"], isVeg: true },
  { id: "eg-6", name: "Eggs Florentine", description: "Poached eggs with spinach", price: 300, category: "eggs", tags: [], isVeg: true },
];

export const getBestsellers = () => {
  return menuItems.filter(item => item.tags?.includes("bestseller")).slice(0, 8);
};

export const getItemsByCategory = (categoryId: string) => {
  return menuItems.filter(item => item.category === categoryId);
};

export const searchItems = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return menuItems.filter(item => 
    item.name.toLowerCase().includes(lowercaseQuery) ||
    item.description.toLowerCase().includes(lowercaseQuery)
  );
};
