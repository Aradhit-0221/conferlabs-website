import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Cloud, DollarSign, BarChart3, TrendingUp, Headphones, Shield, Plug, FileText } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Cloud,
      title: "Cloud-Based Accessibility",
      description: "Access your lab data securely from anywhere, anytime with our cloud infrastructure."
    },
    {
      icon: DollarSign,
      title: "Zero Installation Costs",
      description: "Get started immediately with no hardware investment or complex setup requirements."
    },
    {
      icon: BarChart3,
      title: "Real-Time Data Insights",
      description: "Make informed decisions with live analytics and comprehensive reporting dashboards."
    },
    {
      icon: TrendingUp,
      title: "Seamless Scalability",
      description: "Grow from a single lab to multiple locations without infrastructure constraints."
    },
    {
      icon: Headphones,
      title: "24/7 Technical Support",
      description: "Expert assistance available round the clock to keep your operations running smoothly."
    },
    {
      icon: Shield,
      title: "HIPAA/Compliance Ready",
      description: "Built-in compliance features ensuring adherence to healthcare regulations and standards."
    },
    {
      icon: Plug,
      title: "Integration with Existing Systems",
      description: "Connect seamlessly with your EMR, billing, and diagnostic equipment systems."
    },
    {
      icon: FileText,
      title: "Advanced Analytics & Reporting",
      description: "Generate custom reports and gain insights with powerful analytics tools."
    }
  ];

  return (
    <section id="benefits" className="py-16 sm:py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            Why Choose ConferLabs LIS Software?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Experience the advantages of our modern, cloud-based laboratory management system designed for clinical and pathology labs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group hover-elevate transition-all duration-300 p-8 rounded-xl border border-border/50 bg-card"
                data-testid={`benefit-card-${index}`}
              >
                <div className="flex gap-5 items-start">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{benefit.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
