import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroImage from "@assets/stock_images/medical_laboratory_s_4e010eb6.jpg";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern laboratory"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32">
        <div className="max-w-5xl">
          <div className="mb-6 sm:mb-8 inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 shadow-lg">
            <span className="text-xs sm:text-sm font-semibold text-primary">Trusted by 500+ Laboratories Worldwide</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 sm:mb-8 text-foreground leading-[1.1]">
            Cloud-Based Laboratory Information System for Modern Diagnostics
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-foreground/85 mb-8 sm:mb-10 leading-relaxed max-w-4xl font-medium">
            Transform your diagnostic laboratory with ConferLabs' LIS software. Streamline sample tracking, automate test processing, and deliver accurate results faster with our cloud-based laboratory management system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <Button
              size="lg"
              onClick={scrollToContact}
              data-testid="button-hero-demo"
              className="text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 shadow-xl hover:shadow-2xl transition-all"
            >
              Request Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 bg-background/90 backdrop-blur-md border-2 shadow-lg hover:shadow-xl transition-all"
              data-testid="button-hero-video"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Video
            </Button>
          </div>

          <div className="mt-10 sm:mt-14 flex flex-wrap items-center gap-5 sm:gap-7 md:gap-9 text-sm sm:text-base text-foreground/75">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Zero Installation Cost</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
