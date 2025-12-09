import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building, Hospital, Microscope, Network } from "lucide-react";

export default function TargetAudience() {
  const audiences = [
    {
      icon: Building,
      title: "Diagnostic Centers",
      benefits: [
        "High-volume sample processing",
        "Multi-test panel automation",
        "Quick turnaround time optimization"
      ]
    },
    {
      icon: Hospital,
      title: "Hospital Laboratories",
      benefits: [
        "Seamless EMR integration",
        "STAT test priority handling",
        "Department-wide coordination"
      ]
    },
    {
      icon: Microscope,
      title: "Pathology Centers",
      benefits: [
        "Specialized test workflows",
        "Digital pathology support",
        "Advanced reporting capabilities"
      ]
    },
    {
      icon: Network,
      title: "Multi-Location Lab Chains",
      benefits: [
        "Centralized management",
        "Standardized protocols",
        "Cross-location analytics"
      ]
    }
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Built For Your Laboratory
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tailored solutions for every type of diagnostic facility
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <Card
                key={index}
                className="hover-elevate transition-all duration-300"
                data-testid={`audience-card-${index}`}
              >
                <CardHeader className="gap-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{audience.title}</CardTitle>
                  <CardDescription>
                    <ul className="space-y-2 text-sm">
                      {audience.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
