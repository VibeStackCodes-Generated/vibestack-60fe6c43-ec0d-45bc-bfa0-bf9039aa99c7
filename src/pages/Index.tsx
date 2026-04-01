import HeroSection from "@/components/HeroSection";
import PostCard from "@/components/PostCard";
import NewsletterCTA from "@/components/NewsletterCTA";
import { posts } from "@/lib/data";
import { Compass, TrendingUp, BookOpen } from "lucide-react";

export default function Index() {
  const latestPosts = posts.slice(0, 6);
  const trendingPost = posts[3];
  const recentPosts = posts.slice(4);

  return (
    <div>
      <HeroSection />

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-primary mb-1">
              <Compass className="h-5 w-5" />
              <span className="text-2xl sm:text-3xl font-bold">47</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Countries Explored</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-secondary mb-1">
              <BookOpen className="h-5 w-5" />
              <span className="text-2xl sm:text-3xl font-bold">156</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Stories Published</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-accent mb-1">
              <TrendingUp className="h-5 w-5" />
              <span className="text-2xl sm:text-3xl font-bold">12K</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Monthly Readers</p>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif">Latest Stories</h2>
            <p className="text-muted-foreground mt-1">Fresh dispatches from around the globe</p>
          </div>
        </div>

        {/* Featured large card */}
        <div className="mb-8">
          <PostCard post={trendingPost} variant="large" />
        </div>

        {/* Grid of cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <NewsletterCTA />
      </section>

      {/* More Stories */}
      {recentPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="text-2xl font-bold font-serif mb-8">More Adventures</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
