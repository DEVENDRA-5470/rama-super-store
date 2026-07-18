import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, Star, ArrowUpRight, Sparkles, Shirt, Baby, Gift, Cake, Package, X, ShoppingCart, TrendingUp, Minus, Plus, User, UserRound, MessageCircle } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const categoryList = [
  { name: "All", icon: Package },
  { name: "Men", icon: User },
  { name: "Women", icon: UserRound },
  { name: "Cosmetics", icon: Sparkles },
  { name: "Clothing", icon: Shirt },
  { name: "Kids & School", icon: Baby },
  { name: "Toys", icon: Gift },
  { name: "Wedding", icon: Gift },
  { name: "Bakery", icon: Cake },
];

const products = [
  { id: 1, name: "Herbal Face Cream", category: "Cosmetics", price: 249, rating: 4.6, trending: true, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=85", description: "A gentle, herbal-based face cream suited for daily use, keeps skin hydrated and fresh." },
  { id: 2, name: "Matte Lipstick Set", category: "Cosmetics", price: 349, rating: 4.7, trending: true, img: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=600&q=85", description: "A 4-shade matte lipstick set, long-lasting and smudge-resistant for everyday wear." },
  { id: 3, name: "Cotton Kurta", category: "Clothing", price: 799, rating: 4.4, trending: false, img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=85", description: "Breathable, soft cotton kurta available in multiple sizes, perfect for everyday comfort." },
  { id: 4, name: "Kids School Bag", category: "Kids & School", price: 549, rating: 4.5, trending: true, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=85", description: "Durable, spacious school bag with padded straps, built to last through the school year." },
  { id: 5, name: "Wooden Puzzle Toy", category: "Toys", price: 349, rating: 4.8, trending: true, img: "https://images.unsplash.com/photo-1516981879613-9f5da904015f?w=600&q=85", description: "Educational wooden puzzle toy, safe and engaging for young children." },
  { id: 6, name: "Bridal Accessory Box", category: "Wedding", price: 1299, rating: 4.9, trending: false, img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=85", description: "A curated box of bridal accessories, everything needed for the big day in one place." },
  { id: 7, name: "Chocolate Truffle Cake", category: "Bakery", price: 549, rating: 4.7, trending: true, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=85", description: "Freshly baked chocolate truffle cake, made in-house daily. Pre-orders recommended." },
  { id: 8, name: "Denim Jacket", category: "Clothing", price: 949, rating: 4.3, trending: false, img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=85", description: "Classic denim jacket, a wardrobe staple available in multiple sizes." },
  { id: 13, name: "Kids Puzzle Blocks", category: "Toys", price: 279, rating: 4.6, trending: true, img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=85", description: "Colorful stacking blocks that build motor skills through play." },
  { id: 14, name: "Fondant Birthday Cake", category: "Bakery", price: 799, rating: 4.8, trending: true, img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600&q=85", description: "Custom fondant birthday cake, made fresh with your choice of design." },
  { id: 15, name: "Men's Formal Shirt", category: "Men", price: 699, rating: 4.5, trending: false, img: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=85", description: "Crisp formal shirt for men, comfortable fit suited for daily and office wear." },
  { id: 16, name: "Men's Casual Sneakers", category: "Men", price: 1099, rating: 4.6, trending: true, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=85", description: "Comfortable everyday sneakers for men, built for all-day wear." },
  { id: 17, name: "Women's Ethnic Suit Set", category: "Women", price: 1199, rating: 4.7, trending: true, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=85", description: "Elegant ethnic suit set for women, perfect for festive occasions." },
  { id: 18, name: "Women's Handbag", category: "Women", price: 849, rating: 4.6, trending: false, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=85", description: "Stylish handbag for everyday use, spacious and durable." },
];

function seededShuffle(array, seed) {
  const result = [...array];
  let currentSeed = seed;

  const random = () => {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    return currentSeed / 233280;
  };

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getWeekNumber() {
  const now = new Date();
  const millisecondsInWeek = 7 * 24 * 60 * 60 * 1000;
  return Math.floor(now.getTime() / millisecondsInWeek);
}

function QuickViewModal({ product, onClose }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const whatsappMessage = "Hi, I'd like to order " + quantity + "x " + product.name + " (Rs " + product.price + " each) from Rama General Store.";
  const whatsappLink = "https://wa.me/911234567890?text=" + encodeURIComponent(whatsappMessage);

  return (
    <div className="fixed inset-0 z-[60] bg-neutral-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img src={product.img} alt={product.name} loading="eager" className="w-full aspect-video object-cover rounded-t-3xl" />
          <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-neutral-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">{product.category}</span>
          <h2 className="text-h3 mt-3 mb-2">{product.name}</h2>
          <div className="flex items-center gap-1 mb-4">
            <Star className="w-4 h-4 fill-primary-400 text-primary-400" />
            <span className="text-sm text-neutral-600">{product.rating} rating</span>
          </div>
          <p className="text-neutral-500 leading-relaxed mb-6">{product.description}</p>
          <div className="flex items-center justify-between mb-6">
            <span className="text-3xl font-heading font-bold text-neutral-900">₹{product.price}</span>
            <div className="flex items-center gap-3 bg-neutral-100 rounded-full px-2 py-1.5">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-neutral-50 transition-colors">
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-medium text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-neutral-50 transition-colors">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary w-full flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            Buy Now via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onQuickView, delay }) {
  const askMessage = "Hi, I'd like to know more about " + product.name + " from Rama General Store.";
  const askLink = "https://wa.me/911234567890?text=" + encodeURIComponent(askMessage);

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 reveal-hidden reveal-visible"
      style={{ animationDelay: delay + "ms" }}
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <img src={product.img} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-xs font-medium text-neutral-700 px-3 py-1 rounded-full">
            {product.category}
          </span>
          {product.trending && (
            <span className="bg-primary-500 text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 w-fit">
              <TrendingUp className="w-3 h-3" />
              Trending
            </span>
          )}
        </div>
        <button
          onClick={() => onQuickView(product)}
          className="absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-sm text-neutral-900 text-xs font-medium py-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-neutral-900 hover:text-white"
        >
          Quick View
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-heading font-semibold text-neutral-900 mb-1 truncate">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-primary-400 text-primary-400" />
          <span className="text-xs text-neutral-500">{product.rating}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="font-heading font-bold text-lg text-neutral-900">₹{product.price}</span>
          <button onClick={() => onQuickView(product)} className="text-xs font-medium text-white bg-primary-500 hover:bg-primary-600 px-3 py-1.5 rounded-full transition-colors">Buy Now</button>
        </div>
        <a
          href={askLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-primary-600 border border-primary-200 hover:bg-primary-50 py-2 rounded-full transition-colors duration-200 w-full"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Ask More
        </a>
      </div>
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState(1500);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [heroRef, heroVisible] = useScrollAnimation();
  const [trendingRef, trendingVisible] = useScrollAnimation();
  const [filtersRef, filtersVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  const weekSeed = getWeekNumber();
  const trendingProducts = seededShuffle(products, weekSeed).slice(0, 7);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchTerm.trim() !== "") {
      result = result.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    result = result.filter((p) => p.price <= priceRange);

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchTerm, sortBy, priceRange]);

  return (
    <div className="pt-20">
      <section ref={heroRef} className={heroVisible ? "container-custom pt-12 pb-8 reveal-visible" : "container-custom pt-12 pb-8 reveal-hidden"}>
        <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-3">Explore Our Range</p>
        <h1 className="text-h1 mb-4 max-w-2xl">Everything you need, beautifully organized.</h1>
        <p className="text-neutral-500 text-lg max-w-xl">Browse our full catalogue across men's and women's fashion, cosmetics, kids' essentials, toys, wedding shopping, and fresh bakery items.</p>
      </section>

      <section ref={trendingRef} className={trendingVisible ? "container-custom pb-10 reveal-visible" : "container-custom pb-10 reveal-hidden"}>
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-4 h-4 text-primary-600" />
          <h2 className="font-heading font-semibold text-neutral-900">Trending This Week</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {trendingProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => setQuickViewProduct(product)}
              className="shrink-0 w-40 bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 text-left"
            >
              <div className="aspect-square overflow-hidden">
                <img src={product.img} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-neutral-700 truncate">{product.name}</p>
                <p className="text-sm font-heading font-bold text-neutral-900">₹{product.price}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section ref={filtersRef} className={filtersVisible ? "container-custom pb-8 reveal-visible" : "container-custom pb-8 reveal-hidden"}>
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-neutral-200 bg-white text-sm focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-400 transition-all duration-200"
            />
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-4 h-4 text-neutral-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm font-medium text-neutral-700 bg-white border border-neutral-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-4 focus:ring-primary-100 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8 bg-white rounded-2xl p-4 shadow-card max-w-md">
          <label className="text-sm font-medium text-neutral-600 shrink-0">Max Price: ₹{priceRange}</label>
          <input
            type="range"
            min="100"
            max="1500"
            step="50"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="flex-1 accent-primary-500"
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          {categoryList.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={isActive ? "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-neutral-900 text-white transition-all duration-300" : "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white border border-neutral-200 text-neutral-600 hover:border-primary-300 hover:text-primary-600 transition-all duration-300"}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-neutral-500 mb-5">{filteredProducts.length} products found</p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} delay={(i % 8) * 60} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-neutral-400 text-lg">No products found. Try a different search, category, or price range.</p>
          </div>
        )}
      </section>

      <section ref={ctaRef} className={ctaVisible ? "container-custom py-16 reveal-visible" : "container-custom py-16 reveal-hidden"}>
        <div className="rounded-3xl bg-primary-500 px-8 py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-h2 text-white mb-2">Can't find what you're looking for?</h2>
            <p className="text-primary-50">Visit us in person, our full catalogue is even bigger in-store.</p>
          </div>
          <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 bg-white text-primary-600 font-medium px-7 py-3 rounded-full hover:bg-primary-50 transition-colors">
            Get Directions
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}