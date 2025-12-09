import { Card } from "@/components/ui/card";

export default function IntegrationSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Seamless Integration Capabilities
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect ConferLabs LIS with your existing healthcare ecosystem for unified workflows
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 text-center hover-elevate transition-all duration-300" data-testid="integration-card-0">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Billing Systems</h3>
            <p className="text-muted-foreground">
              Automated billing integration for streamlined revenue cycle management
            </p>
          </Card>

          <Card className="p-8 text-center hover-elevate transition-all duration-300" data-testid="integration-card-1">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">EMR / EHR Platforms</h3>
            <p className="text-muted-foreground">
              HL7/FHIR integration with major electronic medical record systems
            </p>
          </Card>

          <Card className="p-8 text-center hover-elevate transition-all duration-300" data-testid="integration-card-2">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Diagnostic Equipment</h3>
            <p className="text-muted-foreground">
              Direct connection to analyzers, spectrometers, and lab instruments
            </p>
          </Card>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background px-4 text-sm text-muted-foreground">Integration Partners</span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center items-center gap-12">
          <div className="text-muted-foreground font-medium">Epic</div>
          <div className="text-muted-foreground font-medium">Cerner</div>
          <div className="text-muted-foreground font-medium">Meditech</div>
          <div className="text-muted-foreground font-medium">Allscripts</div>
          <div className="text-muted-foreground font-medium">athenahealth</div>
        </div>
      </div>
    </section>
  );
}
