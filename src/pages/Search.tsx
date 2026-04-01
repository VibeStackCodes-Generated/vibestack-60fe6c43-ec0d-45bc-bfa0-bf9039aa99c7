import { useState, useMemo } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { posts } from "@/lib/data";
import PostCard from "@/components/PostCard";
import { Input } from "@/components/ui/input";

export default function Search() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold font-serif mb-2">Search Stories</h1>
      <p className="text-muted-foreground mb-8">Find your next adventure by destination, topic, or keyword.</p>

      <div className="relative mb-10">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search destinations, stories, tips..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-12 pr-10 py-6 text-lg rounded-xl border-2 focus:border-primary"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {query.trim() === "" ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🌍</div>
          <p className="text-muted-foreground text-lg">Start typing to explore our stories</p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Japan", "Iceland", "Safari", "Budget", "Trekking", "Food"].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-4 py-2 bg-muted rounded-full text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">💭</div>
          <p className="text-muted-foreground text-lg">No stories found for "{query}"</p>
          <p className="text-sm text-muted-foreground mt-2">Try a different destination or keyword</p>
        </div>
      ) : (
        <div>
          <p className="text-sm text-muted-foreground mb-6">
            {results.length} {results.length === 1 ? "story" : "stories"} found
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {results.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
