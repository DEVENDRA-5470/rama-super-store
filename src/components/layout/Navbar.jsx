import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import logo from "../../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let stopTimer;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;

      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => {
        setHidden(false);
      }, 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(stopTimer);
    };
  }, []);

  return (
    <header className={hidden ? "fixed top-0 left-0 w-full z-50 transition-transform duration-500 -translate-y-full bg-gradient-to-r from-primary-50/90 via-white/90 to-secondary-50/90 backdrop-blur-xl shadow-xl shadow-neutral-900/10 border-b border-white/20" : scrolled ? "fixed top-0 left-0 w-full z-50 transition-transform duration-500 translate-y-0 bg-gradient-to-r from-primary-50/90 via-white/90 to-secondary-50/90 backdrop-blur-xl shadow-xl shadow-neutral-900/10 border-b border-white/20 animate-drop-in" : "fixed top-0 left-0 w-full z-50 transition-transform duration-500 translate-y-0 bg-gradient-to-r from-primary-50/60 via-white/60 to-secondary-50/60 backdrop-blur-md animate-drop-in"}>
      <nav className="container-custom flex items-center justify-between h-16 sm:h-18 lg:h-20">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 group-hover:scale-105 transition-transform duration-300">
            <img
              src={logo}
              alt="Rama General Store"
              className="w-full h-full object-cover"
            />
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1 bg-white/50 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/40 shadow-sm">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} className={({ isActive }) => isActive ? "block px-3 xl:px-4 py-2 rounded-full font-medium text-sm bg-neutral-900 text-white transition-all duration-300" : "block px-3 xl:px-4 py-2 rounded-full font-medium text-sm text-neutral-600 hover:text-neutral-900 hover:bg-white/60 transition-all duration-300"}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3 xl:gap-4">
          <a href="tel:+911234567890" className="flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors duration-200">
            <Phone className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">+91 12345 67890</span>
          </a>
          <Link to="/contact" className="relative overflow-hidden bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium px-5 xl:px-6 py-2.5 rounded-full shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap">
            Visit Store
          </Link>
        </div>

        <button className="lg:hidden p-2 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 text-neutral-800 shrink-0" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
        </button>
      </nav>

      <div className={isOpen ? "lg:hidden overflow-hidden max-h-screen transition-all duration-300 bg-white/95 backdrop-blur-xl border-t border-white/20" : "lg:hidden overflow-hidden max-h-0 transition-all duration-300 bg-white/95 backdrop-blur-xl"}>
        <ul className="container-custom flex flex-col gap-1 py-4 sm:py-5">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? "block px-4 py-3 rounded-xl font-medium text-sm bg-neutral-900 text-white" : "block px-4 py-3 rounded-xl font-medium text-sm text-neutral-700 hover:bg-neutral-50"}>
                {link.name}
              </NavLink>
            </li>
          ))}
          <li className="pt-3 border-t border-neutral-100 mt-2">
            <a href="tel:+911234567890" className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-neutral-600">
              <Phone className="w-4 h-4 shrink-0" />
              <span>+91 12345 67890</span>
            </a>
          </li>
          <li className="px-4 pt-1">
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-center bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium py-3 rounded-full">Visit Store</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}