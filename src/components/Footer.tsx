import { Chrome } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t bg-gradient-subtle">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left side - Logo and description */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="font-semibold text-lg">Across the Aisle</div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Breaking out of echo chambers, one topic at a time.
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex space-x-6 text-sm">
            <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </a>
          </div>

          {/* Right side - Extension */}
          <div className="flex items-center space-x-4">
            <a
              href="/extension"
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Chrome className="h-4 w-4" />
              <span>Chrome Extension</span>
            </a>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-6 pt-6 border-t text-center text-sm text-muted-foreground">
          © 2024 Across the Aisle. Made for breaking echo chambers.
        </div>
      </div>
    </footer>
  );
};