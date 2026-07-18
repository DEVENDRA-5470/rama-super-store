import { Link } from "react-router-dom";
import { ShoppingBasket, Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-20 min-h-[80vh] flex items-center justify-center">
      <div className="container-custom text-center py-16">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 bg-primary-100 rounded-full animate-pulse" />
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center shadow-xl">
            <ShoppingBasket className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>

        <p className="text-primary-600 font-medium text-sm tracking-wide uppercase mb-4">Aisle Not Found</p>
        <h1 className="text-display text-neutral-900 mb-4">404</h1>
        <h2 className="text-h3 text-neutral-800 mb-4">
          Looks like this page wandered off to the wrong aisle.
        </h2>
        <p className="text-neutral-500 text-lg max-w-lg mx-auto mb-10">
          We checked the cosmetics section, the toy aisle, even behind the bakery counter, but this page just isn't in stock. Don't worry, everything else is exactly where it should be.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/" className="btn-primary flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link to="/products" className="btn-outline flex items-center gap-2">
            <Search className="w-4 h-4" />
            Browse Products
          </Link>
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-8 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-primary-600 transition-colors mx-auto"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Or go back where you came from
        </button>
      </div>
    </div>
  );
}