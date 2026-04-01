import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <Compass className="h-16 w-16 text-primary mx-auto mb-6 animate-spin" style={{ animationDuration: '3s' }} />
        <h1 className="text-5xl font-bold font-serif mb-4">Lost?</h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
          Even the best explorers take a wrong turn sometimes. Let's get you back on the trail.
        </p>
        <Link to="/">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
