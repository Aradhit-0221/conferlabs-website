export default function StatsSection() {
  const stats = [
    { value: "40%", label: "Faster Sample Processing" },
    { value: "99.8%", label: "Accuracy Rate" },
    { value: "60%", label: "Cost Reduction" },
    { value: "10,000+", label: "Daily Tests Managed" },
  ];

  return (
    <section className="py-20 sm:py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12 md:gap-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center"
              data-testid={`stat-card-${index}`}
            >
              <div className="inline-block w-16 h-1.5 bg-gradient-to-r from-primary via-primary to-accent rounded-full mb-6"></div>
              <div className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-primary mb-3">
                {stat.value}
              </div>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
