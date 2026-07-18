import { Link } from "react-router-dom";
import { ShoppingBasket, MapPin, Phone, Mail, Clock } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Gallery", path: "/gallery" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container-custom py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <ShoppingBasket className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <span className="font-heading font-bold text-xl text-white">Rama General Store</span>
          </Link>
          <p className="text-sm text-neutral-400 leading-relaxed mb-4">Your neighborhood store for household essentials, stationery, daily utility items, and everything you need, quality you can trust.</p>
          <div className="flex gap-3">
            {["FB", "IG", "X"].map((label, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-primary-500 transition-colors duration-200 text-xs font-semibold text-white">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-white font-semibold text-base mb-4">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-neutral-400 hover:text-primary-400 transition-colors duration-200">{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-white font-semibold text-base mb-4">Get in Touch</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
              <span className="text-sm text-neutral-400">Basupur, Palna, Mehnagar, Azamgarh, Uttar Pradesh 276204</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary-400 shrink-0" />
              <a href="tel:+911234567890" className="text-sm text-neutral-400 hover:text-primary-400">+91 12345 67890</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary-400 shrink-0" />
              <a href="mailto:hello@thegeneralstore.com" className="text-sm text-neutral-400 hover:text-primary-400">hello@thegeneralstore.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-white font-semibold text-base mb-4">Store Hours</h3>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary-400 shrink-0" />
              <div>
                <p>Mon to Sat: 7:00 AM to 11:00 PM</p>
                <p>Sunday: 7:00 AM to 11:00 PM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">Copyright {year} Rama General Store. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-neutral-500">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}