import { useParams, Link, useNavigate } from "react-router-dom";
import { getPostById, getRelatedPosts } from "@/lib/data";
import { ArrowLeft, MapPin, Clock, Calendar, Share2, Bookmark, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import PostCard from "@/components/PostCard";
import NewsletterCTA from "@/components/NewsletterCTA";
import { toast } from "sonner";
import { useEffect } from "react";

const categoryColors: Record<string, string> = {
  asia: "bg-red-500/10 text-red-600",
  europe: "bg-blue-500/10 text-blue-600",
  americas: "bg-emerald-500/10 text-emerald-600",
  africa: "bg-amber-500/10 text-amber-600",
  tips: "bg-purple-500/10 text-purple-600",
};

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = getPostById(id || "");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold font-serif mb-4">Story Not Found</h1>
        <p className="text-muted-foreground mb-8">This adventure doesn't exist yet.</p>
        <Link to="/" className="text-primary hover:underline">Back to all stories</Link>
      </div>
    );
  }

  const related = getRelatedPosts(post.id, post.category);

  const renderContent = (content: string) => {
    return content.split("\n\n").map((paragraph, i) => {
      if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
        return (
          <h2 key={i} className="text-2xl font-bold font-serif mt-10 mb-4">
            {paragraph.replace(/\*\*/g, "")}
          </h2>
        );
      }
      if (paragraph.startsWith("- ")) {
        const items = paragraph.split("\n").filter(Boolean);
        return (
          <ul key={i} className="list-disc list-inside space-y-2 my-4 text-foreground/80">
            {items.map((item, j) => (
              <li key={j}>{item.replace(/^- /, "")}</li>
            ))}
          </ul>
        );
      }
      const parts = paragraph.split(/\*\*(.*?)\*\*/);
      return (
        <p key={i} className="text-foreground/80 leading-relaxed mb-6">
          {parts.map((part, j) =>
            j % 2 === 1 ? (
              <strong key={j} className="font-semibold text-foreground">{part}</strong>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </p>
      );
    });
  };

  return (
    <article>
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[400px] max-h-[600px] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-6 left-6">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-20 relative z-10">
        <div className="bg-card rounded-xl shadow-xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge className={categoryColors[post.category] || ""}>
              {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
            </Badge>
            {post.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-serif leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <img
                src={post.authorAvatar}
                alt={post.author}
                loading="lazy"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-xs">Travel Writer</p>
              </div>
            </div>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {post.location}, {post.country}
            </span>
          </div>

          <div className="flex gap-2 mb-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Link copied to clipboard!")}
            >
              <Share2 className="h-4 w-4 mr-1" /> Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Story saved to your bookmarks!")}
            >
              <Bookmark className="h-4 w-4 mr-1" /> Save
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("You liked this story!")}
            >
              <Heart className="h-4 w-4 mr-1" /> Like
            </Button>
          </div>

          <Separator className="mb-8" />

          <div className="prose-custom">
            {renderContent(post.content)}
          </div>

          <Separator className="my-10" />

          {/* Author Bio */}
          <div className="flex items-start gap-4 bg-muted/50 rounded-xl p-6">
            <img
              src={post.authorAvatar}
              alt={post.author}
              loading="lazy"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-lg">{post.author}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Travel writer and photographer exploring the world one story at a time.
                When not on the road, you'll find them planning the next adventure over a cup of strong coffee.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold font-serif mb-8">More from {post.category.charAt(0).toUpperCase() + post.category.slice(1)}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <NewsletterCTA />
      </section>
    </article>
  );
}
