import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getFeaturedPosts } from "@/lib/data";
import { useState } from "react";

export default function HeroSection() {
  const featured = getFeaturedPosts();
  const [activeIndex, setActiveIndex] = useState(0);
  const post = featured[activeIndex];

  return (
    <section className="relative">
      <div className="relative h-[70vh] min-h-[500px] max-h-[700px] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 hero-gradient" />

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-16">
          <div className="max-w-7xl mx-auto">
            <Badge className="bg-primary text-white mb-4 text-xs uppercase tracking-wider">
              Featured
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight font-serif mb-4">
              {post.title}
            </h1>
            <p className="text-white/80 max-w-2xl text-base sm:text-lg mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="flex items-center gap-1.5 text-white/70 text-sm">
                <MapPin className="h-4 w-4" />
                {post.location}, {post.country}
              </span>
              <span className="flex items-center gap-1.5 text-white/70 text-sm">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
            <Link
              to={`/post/${post.id}`}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Read Story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {featured.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveIndex(i)}
              className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                i === activeIndex
                  ? "border-primary shadow-lg scale-105"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={p.coverImage}
                alt={p.title}
                loading="lazy"
                className="w-24 h-16 sm:w-32 sm:h-20 object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
