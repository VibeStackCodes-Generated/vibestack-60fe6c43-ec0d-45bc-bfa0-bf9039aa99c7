import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Globe className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight">
              Wanderlust <span className="text-primary">Chronicles</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.slug === "all" ? "/" : `/category/${cat.slug}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-muted ${
                  (cat.slug === "all" && location.pathname === "/") ||
                  location.pathname === `/category/${cat.slug}`
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link to="/search">
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-3 space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.slug === "all" ? "/" : `/category/${cat.slug}`}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-muted ${
                  (cat.slug === "all" && location.pathname === "/") ||
                  location.pathname === `/category/${cat.slug}`
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
