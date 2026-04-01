import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { BlogPost } from "@/lib/data";

interface PostCardProps {
  post: BlogPost;
  variant?: "default" | "large" | "compact";
}

const categoryColors: Record<string, string> = {
  asia: "bg-red-500/10 text-red-600",
  europe: "bg-blue-500/10 text-blue-600",
  americas: "bg-emerald-500/10 text-emerald-600",
  africa: "bg-amber-500/10 text-amber-600",
  tips: "bg-purple-500/10 text-purple-600",
};

export default function PostCard({ post, variant = "default" }: PostCardProps) {
  if (variant === "large") {
    return (
      <Link to={`/post/${post.id}`} className="group">
        <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-full min-h-[280px] overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <Badge className={`w-fit mb-3 ${categoryColors[post.category] || ''}`}>
                {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
              </Badge>
              <h3 className="text-xl sm:text-2xl font-bold font-serif mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {post.location}, {post.country}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-5">
                <img
                  src={post.authorAvatar}
                  alt={post.author}
                  loading="lazy"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium">{post.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link to={`/post/${post.id}`} className="group flex gap-4 items-start">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h4>
          <p className="text-xs text-muted-foreground mt-1">
            {post.location} · {post.readTime}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/post/${post.id}`} className="group">
      <Card className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div className="relative h-52 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <Badge className={categoryColors[post.category] || ''}>
              {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/90 rounded-full p-1.5">
              <ArrowUpRight className="h-4 w-4 text-foreground" />
            </div>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-bold font-serif text-lg mb-2 group-hover:text-primary transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2 flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={post.authorAvatar}
                alt={post.author}
                loading="lazy"
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-xs font-medium">{post.author}</span>
            </div>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
