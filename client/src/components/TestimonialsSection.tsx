import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import testimonial1 from "@assets/generated_images/Testimonial_Dr_Priya_Sharma_d9a66a79.png";
import testimonial2 from "@assets/generated_images/Testimonial_Dr_Rajesh_Kumar_c4014e29.png";
import testimonial3 from "@assets/generated_images/Testimonial_Dr_Anita_Desai_2118bdee.png";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "ConferLabs has transformed our laboratory operations. We've reduced sample processing time by 35% and virtually eliminated manual errors. The real-time tracking is invaluable.",
      author: "Dr. Priya Sharma",
      role: "Lab Director",
      organization: "Metropolitan Diagnostics Center",
      image: testimonial1
    },
    {
      quote: "The implementation was seamless, and the ROI was immediate. Our turnaround times improved dramatically, and our pathologists can now handle 40% more cases without additional staff.",
      author: "Dr. Rajesh Kumar",
      role: "Chief Pathologist",
      organization: "Sunshine Hospital Laboratory",
      image: testimonial2
    },
    {
      quote: "What sets ConferLabs apart is the exceptional support team and the system's flexibility. It adapts to our workflows rather than forcing us to change. A game-changer for our multi-location lab chain.",
      author: "Dr. Anita Desai",
      role: "Clinical Laboratory Manager",
      organization: "Advanced PathLabs Network",
      image: testimonial3
    }
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            Trusted by Laboratory Professionals Worldwide
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            See how lab directors, pathologists, and clinical laboratory managers transformed their operations with ConferLabs LIS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="hover-elevate transition-all duration-300 p-8 rounded-xl border border-border/50 bg-card"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="mb-6">
                <svg className="w-10 h-10 text-primary/15" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <p className="text-base text-foreground mb-7 leading-relaxed">
                {testimonial.quote}
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <Avatar className="w-14 h-14 ring-2 ring-primary/10">
                  <AvatarImage src={testimonial.image} alt={testimonial.author} />
                  <AvatarFallback>{testimonial.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground text-base">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.organization}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
