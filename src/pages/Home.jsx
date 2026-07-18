import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Shirt, Baby, Gift, Cake, ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown, Star, Truck, ShieldCheck, HeartHandshake, Mail, MessageCircle } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const categories = [
  { name: "Cosmetics & Beauty", count: "150+ items", icon: Sparkles },
  { name: "Clothing & Fashion", count: "200+ items", icon: Shirt },
  { name: "Kids & School Needs", count: "180+ items", icon: Baby },
  { name: "Toys & Games", count: "100+ items", icon: Gift },
  { name: "Wedding & Celebration", count: "90+ items", icon: Gift },
  { name: "Cakes & Bakery", count: "50+ items", icon: Cake },
];

const stats = [
  { value: "20+", label: "Years Serving the Community" },
  { value: "10,000+", label: "Happy Customers" },
  { value: "800+", label: "Products in Store" },
  { value: "6", label: "Product Categories" },
];

const features = [
  { icon: Truck, title: "Fast Local Delivery", description: "Order today, delivered to your doorstep within hours across the neighborhood." },
  { icon: ShieldCheck, title: "Quality You Can Trust", description: "Every product is personally checked before it reaches our shelves." },
  { icon: HeartHandshake, title: "Two Decades of Care", description: "Twenty years of building relationships, not just transactions." },
];

const process = [
  { step: "01", title: "Browse or Visit", description: "Explore our catalogue online or walk into the store, whichever suits you." },
  { step: "02", title: "Pick What You Need", description: "From daily essentials to celebration shopping, find it all in one place." },
  { step: "03", title: "Enjoy Fast Service", description: "Quick checkout in-store, or fast local delivery straight to your door." },
];

const testimonials = [
  { name: "Priya Sharma", role: "Local Resident", quote: "Found everything for my daughter's birthday, decorations, cake, and gifts, all in one visit. Saved me a whole day of running around." },
  { name: "Rajesh Kumar", role: "Parent", quote: "Their school supplies section is a lifesaver every June. Uniforms, bags, stationery, all sorted before the new session starts." },
  { name: "Anita Verma", role: "Bride-to-be", quote: "Got most of my wedding shopping done here, from accessories to gifting items. The staff genuinely helped me plan the whole list." },
  { name: "Vikram Singh", role: "Regular Customer", quote: "The cash withdrawal service has saved me so many trips to the bank. Quick, safe, and always available when I need it." },
  { name: "Meena Gupta", role: "Working Professional", quote: "I book my Tatkal tickets here every time, way easier than fighting with the app on my phone at 10 AM sharp." },
  { name: "Ramesh Yadav", role: "Local Resident", quote: "Been shopping here for over 15 years. The staff knows my family by name and always has what we need in stock." },
  { name: "Sunita Devi", role: "Homemaker", quote: "Best place for daily essentials and household items. The quality is consistent and prices are always fair." },
  { name: "Arjun Patel", role: "College Student", quote: "Quick bill payments and mobile recharge right here, no need to download five different apps for everything." },
  { name: "Kavita Mishra", role: "Mother of Two", quote: "Their kids' section has genuinely good quality toys and school supplies. My children love picking things out here." },
  { name: "Deepak Kumar", role: "Small Business Owner", quote: "Reliable, fast, and always friendly service. This store has become an essential part of how our family runs errands." },
];

const quickFaqs = [
  { question: "What kind of products does Rama General Store sell?", answer: "We stock cosmetics, clothing, kids' essentials, toys, wedding supplies, and fresh cakes, plus everyday services like ticket booking and bill payments." },
  { question: "Do you offer home delivery?", answer: "Yes, we offer fast local delivery within a few hours for orders placed within our neighborhood service area." },
  { question: "Can I order or ask about products via WhatsApp?", answer: "Yes, you can message us directly on WhatsApp for product enquiries, orders, or Buy Now requests." },
  { question: "What are your store hours?", answer: "We're open Monday to Saturday from 8:00 AM to 9:00 PM, and Sunday from 9:00 AM to 6:00 PM." },
];

const heroImages = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=90",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=90",
  "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=1200&q=90",
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=90",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=90",
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=85", label: "Cosmetics Section" },
  { src: "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=85", label: "Kids Toys Aisle" },
  { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=85", label: "Clothing Racks" },
  { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=85", label: "Bakery Counter" },
];

function TypewriterText({ text, speed = 40, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let index = 0;
    setDisplayedText("");

    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [text, speed, started]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  if (!started) return <span className="opacity-0">{text}</span>;

  return (
    <>
      {displayedText}
      <span className={showCursor ? "text-primary-500 opacity-100" : "text-primary-500 opacity-0"}>|</span>
    </>
  );
}

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden min-h-[220px] sm:min-h-[280px] lg:min-h-[380px] shadow-2xl">
      {heroImages.map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Store"
          loading={i === 0 ? "eager" : "lazy"}
          className={
            i === index
              ? "absolute inset-0 w-full h-full object-cover opacity-100 transition-opacity duration-700"
              : "absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700"
          }
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/10 to-transparent" />
      <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 lg:p-8">
        <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-2xl bg-primary-500 flex items-center justify-center mb-3 sm:mb-4">
          <Gift className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white" />
        </div>
        <p className="text-white font-heading font-semibold text-base sm:text-lg lg:text-xl">10,000+ Happy Customers</p>
        <p className="text-neutral-200 text-xs sm:text-sm">shop with us regularly</p>
      </div>
      <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-10 flex gap-1.5">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={i === index ? "w-6 h-1.5 rounded-full bg-white transition-all" : "w-1.5 h-1.5 rounded-full bg-white/50 transition-all"}
            aria-label={"Slide " + (i + 1)}
          />
        ))}
      </div>
    </div>
  );
}

function GalleryCarousel() {
  const [index, setIndex] = useState(0);
  const visibleCount = 3;

  const next = () => setIndex((prev) => (prev + 1) % galleryImages.length);
  const prev = () => setIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  const visibleImages = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleImages.push(galleryImages[(index + i) % galleryImages.length]);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="text-h2 mb-2">Inside Our Store</h2>
          <p className="text-neutral-500 text-sm sm:text-base">A glimpse of what's waiting for you.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={prev} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors shrink-0" aria-label="Previous">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={next} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors shrink-0" aria-label="Next">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {visibleImages.map((img, i) => (
          <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
            <img src={img.src} alt={img.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent" />
            <p className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white font-medium text-sm">{img.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const next = () => setStartIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const visibleTestimonials = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleTestimonials.push(testimonials[(startIndex + i) % testimonials.length]);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-3">Testimonials</p>
          <h2 className="text-h2 mb-2">What Our Customers Say</h2>
          <p className="text-neutral-500 text-sm sm:text-base">Real experiences from people in our community.</p>
        </div>
        <div className="hidden sm:flex gap-2">
          <button onClick={prev} className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors" aria-label="Previous">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={next} className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors" aria-label="Next">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {visibleTestimonials.map((t, i) => (
          <div key={startIndex + "-" + i} className="bg-white rounded-2xl p-6 sm:p-7 shadow-card">
            <div className="flex gap-0.5 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary-400 text-primary-400" />
              ))}
            </div>
            <p className="text-neutral-600 leading-relaxed mb-5 text-sm sm:text-base">"{t.quote}"</p>
            <div>
              <p className="font-heading font-semibold text-neutral-900 text-sm">{t.name}</p>
              <p className="text-xs text-neutral-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex sm:hidden gap-2 justify-center mt-6">
        <button onClick={prev} className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors" aria-label="Previous">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button onClick={next} className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors" aria-label="Next">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function QuickFaqItem({ item, isOpen, onClick }) {
  return (
    <div className="border-b border-neutral-200 last:border-b-0">
      <button onClick={onClick} className="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left group">
        <span className="font-heading font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors duration-200 text-sm sm:text-base">
          {item.question}
        </span>
        <ChevronDown className={isOpen ? "w-5 h-5 text-primary-600 shrink-0 transition-transform duration-300 rotate-180" : "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300"} />
      </button>
      <div className={isOpen ? "grid transition-all duration-300 grid-rows-[1fr] opacity-100 pb-4 sm:pb-5" : "grid transition-all duration-300 grid-rows-[0fr] opacity-0"}>
        <div className="overflow-hidden">
          <p className="text-neutral-500 leading-relaxed text-sm sm:text-base">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const whatsappMessage = "Hi, I would like to know more about Rama General Store.";
  const whatsappLink = "https://wa.me/911234567890?text=" + encodeURIComponent(whatsappMessage);

  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [statsRef, statsVisible] = useScrollAnimation();
  const [featuresRef, featuresVisible] = useScrollAnimation();
  const [categoriesRef, categoriesVisible] = useScrollAnimation();
  const [processRef, processVisible] = useScrollAnimation();
  const [galleryRef, galleryVisible] = useScrollAnimation();
  const [testimonialsRef, testimonialsVisible] = useScrollAnimation();
  const [faqRef, faqVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();

  return (
    <div className="pt-16 sm:pt-18 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-200 via-primary-50 to-secondary-200">
        <div className="container-custom pt-10 sm:pt-12 lg:pt-16 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-primary-600 font-medium text-xs sm:text-sm tracking-wide uppercase mb-3 sm:mb-4">
                <b><TypewriterText text="Serving Azamgarh for 20+ Years." speed={35} /></b>
              </p>
              <h1 className="text-display text-neutral-900 mb-4 sm:mb-6 max-w-xl min-h-[1.2em]">
                <TypewriterText text="From everyday essentials to life's big moments." speed={45} />
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-6 sm:mb-8 max-w-md">
                Cosmetics, clothing, kids' school needs, toys, wedding shopping, and fresh cakes, one store for every occasion in your life.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
                <Link to="/products" className="btn-primary">Browse Products</Link>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-700 font-medium hover:text-primary-600 transition-colors text-sm sm:text-base"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <HeroCarousel />
            </div>
          </div>
        </div>
      </section>

      <section ref={statsRef} className={statsVisible ? "container-custom py-8 sm:py-10 reveal-visible" : "container-custom py-8 sm:py-10 reveal-hidden"}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-y border-neutral-200 py-6 sm:py-10">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-h2 text-primary-600 mb-1">{stat.value}</p>
              <p className="text-xs sm:text-sm text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={featuresRef} className={featuresVisible ? "container-custom py-10 sm:py-14 reveal-visible" : "container-custom py-10 sm:py-14 reveal-hidden"}>
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <p className="text-primary-600 font-medium text-xs sm:text-sm tracking-wide uppercase mb-3">Why Shop With Us</p>
          <h2 className="text-h2 mb-3">Built on trust, refined over two decades.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-200 rounded-2xl overflow-hidden">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="bg-white p-6 sm:p-8 flex flex-col items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={categoriesRef} className={categoriesVisible ? "container-custom py-8 sm:py-10 reveal-visible" : "container-custom py-8 sm:py-10 reveal-hidden"}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <h2 className="text-h2 mb-2">Shop by Category</h2>
            <p className="text-neutral-500 text-sm sm:text-base">Everything for every occasion, under one roof.</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-neutral-500 hover:text-primary-600 transition-colors">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link key={i} to="/products" className="group relative rounded-2xl bg-neutral-100 hover:bg-neutral-900 p-6 sm:p-7 transition-colors duration-300 min-h-[140px] sm:min-h-[160px] flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white group-hover:bg-primary-500 flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-neutral-900 group-hover:text-white transition-colors mb-1">{cat.name}</h3>
                  <p className="text-xs sm:text-sm text-neutral-500 group-hover:text-neutral-400 transition-colors">{cat.count}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section ref={processRef} className={processVisible ? "container-custom py-10 sm:py-14 reveal-visible" : "container-custom py-10 sm:py-14 reveal-hidden"}>
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <p className="text-primary-600 font-medium text-xs sm:text-sm tracking-wide uppercase mb-3">How It Works</p>
          <h2 className="text-h2 mb-3">Shopping made simple, in three steps.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {process.map((p, i) => (
            <div key={i} className="relative">
              <span className="text-4xl sm:text-5xl font-heading font-bold text-primary-100 block mb-3">{p.step}</span>
              <h3 className="font-heading font-semibold text-lg text-neutral-900 mb-2">{p.title}</h3>
              <p className="text-neutral-500 leading-relaxed text-sm">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={galleryRef} className={galleryVisible ? "container-custom py-8 sm:py-10 reveal-visible" : "container-custom py-8 sm:py-10 reveal-hidden"}>
        <GalleryCarousel />
      </section>

      <section ref={testimonialsRef} className={testimonialsVisible ? "container-custom py-10 sm:py-14 reveal-visible" : "container-custom py-10 sm:py-14 reveal-hidden"}>
        <TestimonialSlider />
      </section>

      <section ref={faqRef} className={faqVisible ? "container-custom py-10 sm:py-14 reveal-visible" : "container-custom py-10 sm:py-14 reveal-hidden"}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
          <div className="lg:col-span-4">
            <p className="text-primary-600 font-medium text-xs sm:text-sm tracking-wide uppercase mb-3">Got Questions?</p>
            <h2 className="text-h2 mb-3">Quick answers before you visit.</h2>
            <p className="text-neutral-500 mb-6 text-sm sm:text-base">Can't find what you're looking for?</p>
            <Link to="/faq" className="inline-flex items-center gap-1.5 text-primary-600 font-medium hover:gap-2.5 transition-all text-sm sm:text-base">
              View All FAQs
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-card px-4 sm:px-6 md:px-8">
              {quickFaqs.map((item, index) => (
                <QuickFaqItem
                  key={index}
                  item={item}
                  isOpen={openFaqIndex === index}
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-custom py-10 sm:py-14">
        <div className="rounded-3xl bg-neutral-100 px-5 sm:px-8 py-8 sm:py-12 md:px-14 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary-500 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-base sm:text-lg text-neutral-900 mb-1">Stay in the loop</h3>
              <p className="text-xs sm:text-sm text-neutral-500">Get updates on new arrivals, offers, and seasonal collections.</p>
            </div>
          </div>
          <form className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 px-4 py-3 rounded-full border border-neutral-200 bg-white text-sm focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-400 transition-all duration-200"
            />
            <button type="submit" className="btn-primary shrink-0">Subscribe</button>
          </form>
        </div>
      </section>

      <section ref={ctaRef} className={ctaVisible ? "container-custom py-10 sm:py-16 reveal-visible" : "container-custom py-10 sm:py-16 reveal-hidden"}>
        <div className="rounded-3xl bg-primary-500 px-5 sm:px-8 py-10 sm:py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div>
            <h2 className="text-h2 text-white mb-2">Planning something special?</h2>
            <p className="text-primary-50 text-sm sm:text-base">Weddings, birthdays, back-to-school, we've got you covered.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-medium px-5 sm:px-6 py-3 rounded-full hover:bg-white/20 transition-colors text-sm sm:text-base"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-primary-600 font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-primary-50 transition-colors text-sm sm:text-base">
              Get Directions
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}