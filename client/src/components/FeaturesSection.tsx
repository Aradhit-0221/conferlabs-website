import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Beaker, ClipboardCheck, LineChart, ShieldCheck, Package, Building2 } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Beaker,
      title: "Sample Tracking & Management",
      description: "Track every sample from collection to result with barcode integration and real-time status updates."
    },
    {
      icon: ClipboardCheck,
      title: "Automated Test Processing",
      description: "Streamline workflows with automated test ordering, processing, and quality control checks."
    },
    {
      icon: LineChart,
      title: "Real-Time Results Reporting",
      description: "Generate and deliver accurate test results instantly with customizable report templates."
    },
    {
      icon: ShieldCheck,
      title: "Quality Control & Compliance",
      description: "Maintain regulatory compliance with built-in QC protocols and comprehensive audit trails."
    },
    {
      icon: Package,
      title: "Inventory & Reagent Management",
      description: "Optimize stock levels, track reagent usage, and automate reordering with smart inventory control."
    },
    {
      icon: Building2,
      title: "Multi-Location Lab Support",
      description: "Manage multiple lab locations seamlessly with centralized data and distributed workflows."
    }
  ];

  return (
    <section id="features" className="py-20 sm:py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-semibold text-primary">
              Comprehensive Features
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 sm:mb-6">
            Complete Laboratory Information System
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Everything your clinical laboratory needs - from sample tracking to results reporting in one powerful LIS platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group hover-elevate transition-all duration-300 p-10 rounded-2xl border-2 border-border/40 bg-card shadow-md hover:shadow-xl"
                data-testid={`feature-card-${index}`}
              >
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 flex items-center justify-center group-hover:from-primary/15 group-hover:to-accent/15 transition-all shadow-sm border border-primary/10">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
