import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Images } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const galleryCategories = ["All", "Store Interior", "Products", "Events", "Customers"];

const galleryStats = [
  { value: "24+", label: "Photos & Counting" },
  { value: "20+", label: "Years Captured" },
  { value: "6", label: "Product Categories" },
  { value: "10,000+", label: "Happy Faces" },
];

const galleryItems = [
  { id: 1, category: "Store Interior", label: "Cosmetics Aisle", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=85" },
  { id: 2, category: "Products", label: "Kids Toys Section", img: "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=800&q=85" },
  { id: 3, category: "Store Interior", label: "Clothing Racks", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=85" },
  { id: 4, category: "Products", label: "Bakery Counter", img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=85" },
  { id: 5, category: "Events", label: "Wedding Season Display", img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85" },
  { id: 6, category: "Customers", label: "Happy Shoppers", img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&q=85" },
  { id: 7, category: "Products", label: "Fresh Cakes", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85" },
  { id: 8, category: "Store Interior", label: "Checkout Counter", img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=85" },
  { id: 9, category: "Events", label: "Back to School Sale", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85" },
  { id: 10, category: "Products", label: "Beauty Essentials", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=85" },
  { id: 11, category: "Customers", label: "Regular Family Visit", img: "https://images.unsplash.com/photo-1543168256-418811576931?w=800&q=85" },
  { id: 12, category: "Store Interior", label: "Toy Aisle", img: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800&q=85" },
  { id: 13, category: "Products", label: "Men's Fashion Rack", img: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=800&q=85" },
  { id: 14, category: "Products", label: "Women's Ethnic Wear", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=85" },
  { id: 15, category: "Events", label: "Festival Season Setup", img: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309b?w=800&q=85" },
  { id: 16, category: "Store Interior", label: "Perfume Counter", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=85" },
  { id: 17, category: "Products", label: "School Stationery Rack", img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&q=85" },
  { id: 18, category: "Customers", label: "Weekend Rush", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=85" },
  { id: 19, category: "Events", label: "Wedding Gifting Corner", img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=85" },
  { id: 20, category: "Products", label: "Puzzle Toy Display", img: "https://images.unsplash.com/photo-1516981879613-9f5da904015f?w=800&q=85" },
  { id: 21, category: "Store Interior", label: "Handbag Section", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=85" },
  { id: 22, category: "Products", label: "Birthday Cake Selection", img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=85" },
  { id: 23, category: "Customers", label: "Kids Choosing Toys", img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=85" },
  { id: 24, category: "Store Interior", label: "Sneaker Wall", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=85" },
];

function GalleryImage({ item, onClick, delay }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      onClick={onClick}
      className="group relative w-full rounded-2xl overflow-hidden block break-inside-avoid shadow-card hover:shadow-card-hover transition-all duration-300 reveal-hidden reveal-visible"
      style={{ animationDelay: delay + "ms" }}
    >
      {!loaded && (
        <div className="absolute inset-0 bg-neutral-200 animate-pulse aspect-square" />
      )}
      <img
        src={item.img}
        alt={item.label}
        onLoad={() => setLoaded(true)}
        className={
          loaded
            ? "w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 opacity-100"
            : "w-full h-auto object-cover opacity-0"
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <p className="absolute bottom-4 left-4 text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {item.label}
      </p>
    </button>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [headerRef, headerVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const lightboxImage = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const showNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const showPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div className="pt-20">
      <section ref={headerRef} className={headerVisible ? "container-custom pt-12 pb-8 reveal-visible" : "container-custom pt-12 pb-8 reveal-hidden"}>
        <div className="flex items-center gap-2 mb-3">
          <Camera className="w-4 h-4 text-primary-600" />
          <p className="text-primary-600 font-medium text-sm tracking-wide uppercase">Take a Look Inside</p>
        </div>
        <h1 className="text-h1 mb-4 max-w-2xl">A glimpse of life at Rama General Store.</h1>
        <p className="text-neutral-500 text-lg max-w-2xl">
          From our carefully organized aisles to the everyday moments shared with our customers, this gallery captures what twenty years of serving this neighborhood truly looks like. Every corner of our store tells a story, from the cosmetics counter to the bakery display, from festival setups to quiet weekday mornings.
        </p>
      </section>

      <section ref={statsRef} className={statsVisible ? "container-custom pb-10 reveal-visible" : "container-custom pb-10 reveal-hidden"}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-neutral-200 py-8">
          {galleryStats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-h2 text-primary-600 mb-1">{stat.value}</p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-custom pb-8">
        <div className="flex items-center gap-2 mb-5">
          <Images className="w-4 h-4 text-primary-600" />
          <h2 className="font-heading font-semibold text-neutral-900">Browse by Category</h2>
        </div>
        <div className="flex flex-wrap gap-3 mb-10">
          {galleryCategories.map((cat) => {
            const isActive = activeCategory === cat;
            const count = cat === "All" ? galleryItems.length : galleryItems.filter((item) => item.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={isActive ? "px-5 py-2.5 rounded-full text-sm font-medium bg-neutral-900 text-white transition-all duration-300" : "px-5 py-2.5 rounded-full text-sm font-medium bg-white border border-neutral-200 text-neutral-600 hover:border-primary-300 hover:text-primary-600 transition-all duration-300"}
              >
                {cat} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-neutral-500 mb-6">Showing {filteredItems.length} photos</p>

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {filteredItems.map((item, i) => (
            <GalleryImage
              key={item.id}
              item={item}
              onClick={() => setLightboxIndex(i)}
              delay={(i % 8) * 60}
            />
          ))}
        </div>
      </section>

      <section ref={ctaRef} className={ctaVisible ? "container-custom py-16 reveal-visible" : "container-custom py-16 reveal-hidden"}>
        <div className="rounded-3xl bg-primary-500 px-8 py-14 md:px-14 text-center">
          <h2 className="text-h2 text-white mb-3">Want to see it in person?</h2>
          <p className="text-primary-50 max-w-lg mx-auto">
            Photos only tell part of the story. Come visit us and experience the full range of what we offer, in person.
          </p>
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] bg-neutral-900/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              key={lightboxImage.id}
              src={lightboxImage.img}
              alt={lightboxImage.label}
              className="w-full h-auto rounded-2xl shadow-2xl animate-drop-in"
            />
            <p className="text-white text-center mt-4 font-medium">{lightboxImage.label}</p>
            <p className="text-neutral-400 text-center text-sm mt-1">
              {lightboxIndex + 1} of {filteredItems.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}