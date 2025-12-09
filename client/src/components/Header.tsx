import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/90 border-b border-border/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl tracking-tight">ConferLabs</span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => scrollToSection('features')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all hover-elevate px-4 py-2 rounded-lg"
              data-testid="link-features"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all hover-elevate px-4 py-2 rounded-lg"
              data-testid="link-benefits"
            >
              Benefits
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all hover-elevate px-4 py-2 rounded-lg"
              data-testid="link-testimonials"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all hover-elevate px-4 py-2 rounded-lg"
              data-testid="link-contact"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => scrollToSection('contact')}
              data-testid="button-request-demo"
              className="hidden md:inline-flex shadow-md"
            >
              Request Demo
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('features')}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors hover-elevate px-4 py-3 rounded-md text-left"
                data-testid="mobile-link-features"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('benefits')}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors hover-elevate px-4 py-3 rounded-md text-left"
                data-testid="mobile-link-benefits"
              >
                Benefits
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors hover-elevate px-4 py-3 rounded-md text-left"
                data-testid="mobile-link-testimonials"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors hover-elevate px-4 py-3 rounded-md text-left"
                data-testid="mobile-link-contact"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="mt-2"
                data-testid="mobile-button-request-demo"
              >
                Request Demo
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
