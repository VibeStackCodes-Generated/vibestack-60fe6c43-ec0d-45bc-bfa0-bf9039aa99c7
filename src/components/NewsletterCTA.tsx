import { Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Welcome aboard! Check your inbox for a confirmation.");
      setEmail("");
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-accent mx-4 sm:mx-0">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl" />
      </div>
      <div className="relative px-6 py-12 sm:px-12 sm:py-16 text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Sparkles className="h-4 w-4" />
          Join 12,000+ travelers
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif mb-3">
          Stories Worth Traveling For
        </h2>
        <p className="text-white/80 max-w-lg mx-auto mb-8">
          Get weekly travel stories, destination guides, and insider tips
          delivered straight to your inbox. No spam, just wanderlust.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <Button type="submit" className="bg-white text-primary hover:bg-white/90 font-semibold px-6 py-3">
            <Mail className="h-4 w-4 mr-2" />
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
