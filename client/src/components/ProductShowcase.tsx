import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import dashboardImage from "@assets/generated_images/LIS_dashboard_interface_mockup_20ca6326.png";
import sampleTrackingImage from "@assets/generated_images/Sample_tracking_system_image_81b79700.png";

export default function ProductShowcase() {
  const modules = [
    {
      title: "Sample Management",
      image: sampleTrackingImage,
      points: [
        "Barcode-based sample identification",
        "Automated sample routing",
        "Chain of custody tracking",
        "Storage location management"
      ],
      reverse: false
    },
    {
      title: "Test Processing & Analytics",
      image: dashboardImage,
      points: [
        "Integrated test catalog management",
        "Automated result validation",
        "Advanced analytics dashboard",
        "Custom report generation"
      ],
      reverse: true
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Powerful Product Modules
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Integrated solutions designed to optimize every aspect of laboratory operations
          </p>
        </div>

        <div className="space-y-24">
          {modules.map((module, index) => (
            <div
              key={index}
              className={`flex flex-col ${module.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
              data-testid={`product-module-${index}`}
            >
              <div className="flex-1">
                <img
                  src={module.image}
                  alt={module.title}
                  className="w-full rounded-lg shadow-lg"
                />
              </div>
              <div className="flex-1 space-y-6">
                <h3 className="text-3xl md:text-4xl font-semibold">{module.title}</h3>
                <ul className="space-y-4">
                  {module.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-lg text-foreground/90">{point}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="gap-2" data-testid={`button-learn-more-${index}`}>
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
