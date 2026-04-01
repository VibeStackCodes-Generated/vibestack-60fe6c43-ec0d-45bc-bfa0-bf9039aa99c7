import { useParams, Link } from "react-router-dom";
import { getPostsByCategory, categories } from "@/lib/data";
import PostCard from "@/components/PostCard";
import NewsletterCTA from "@/components/NewsletterCTA";
import { MapPin } from "lucide-react";

const categoryHeroes: Record<string, { image: string; description: string }> = {
  asia: {
    image: "https://img.vibestack.site/s/asia%20temple%20landscape%20scenic/1600/500",
    description: "Ancient temples, bustling markets, and landscapes that take your breath away. Explore the world's most diverse continent.",
  },
  europe: {
    image: "https://img.vibestack.site/s/europe%20village%20scenic%20landscape/1600/500",
    description: "Cobblestone streets, centuries of history, and culinary traditions that define cultures. Discover Europe's timeless charm.",
  },
  americas: {
    image: "https://img.vibestack.site/s/south%20america%20mountains%20landscape/1600/500",
    description: "From Patagonian glaciers to Caribbean beaches, the Americas offer adventures at every scale.",
  },
  africa: {
    image: "https://img.vibestack.site/s/africa%20savanna%20sunset%20landscape/1600/500",
    description: "Safari sunsets, ancient medinas, and landscapes of staggering beauty. Africa will change the way you see the world.",
  },
  tips: {
    image: "https://img.vibestack.site/s/travel%20planning%20map%20compass/1600/500",
    description: "Practical advice, packing guides, and budget tips to help you travel smarter and further.",
  },
};

export default function Category() {
  const { slug } = useParams();
  const categorySlug = slug || "all";
  const categoryInfo = categories.find((c) => c.slug === categorySlug);
  const posts = getPostsByCategory(categorySlug);
  const hero = categoryHeroes[categorySlug];

  if (!categoryInfo) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold font-serif mb-4">Category Not Found</h1>
        <Link to="/" className="text-primary hover:underline">Back to all stories</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Category Hero */}
      {hero && (
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            src={hero.image}
            alt={categoryInfo.name}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                <MapPin className="h-4 w-4" />
                {posts.length} {posts.length === 1 ? "story" : "stories"}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white font-serif">
                {categoryInfo.name}
              </h1>
              <p className="text-white/80 mt-2 max-w-2xl">{hero.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No stories in this category yet.</p>
            <Link to="/" className="text-primary hover:underline mt-4 inline-block">Browse all stories</Link>
          </div>
        ) : (
          <>
            {posts.length > 0 && (
              <div className="mb-8">
                <PostCard post={posts[0]} variant="large" />
              </div>
            )}
            {posts.length > 1 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.slice(1).map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <NewsletterCTA />
      </section>
    </div>
  );
}
