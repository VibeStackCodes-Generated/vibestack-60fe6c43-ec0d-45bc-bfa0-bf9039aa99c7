import { Link } from "react-router-dom";
import { Globe, Instagram, Twitter, Youtube, Mail } from "lucide-react";
import { categories } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Globe className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold text-white">
                Wanderlust <span className="text-primary">Chronicles</span>
              </span>
            </Link>
            <p className="text-background/60 max-w-md leading-relaxed">
              Stories from the road, guides for the curious, and inspiration for
              your next adventure. We believe travel transforms not just where
              you go, but who you become.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-background/50 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/50 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/50 hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/50 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Destinations</h4>
            <ul className="space-y-2">
              {categories.filter(c => c.slug !== 'all').map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-background/50 hover:text-primary transition-colors text-sm"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-background/60 text-sm mb-4">
              Get weekly travel stories and tips delivered to your inbox.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-background/10 border border-background/20 rounded-md text-sm text-white placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/40 text-sm">
          © 2025 Wanderlust Chronicles. All rights reserved. Made with ❤️ and wanderlust.
        </div>
      </div>
    </footer>
  );
}
