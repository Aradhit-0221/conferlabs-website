import { Shield, Award, Lock, Globe2, CheckCircle2, Globe } from "lucide-react";

export default function InternationalCompliance() {
  return (
    <section className="py-16 sm:py-20 md:py-32 bg-gradient-to-br from-accent/5 via-background to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Globe className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">For International Markets</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            Built for Global Healthcare Standards
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            ConferLabs is designed to support international healthcare IT standards and regulatory frameworks for laboratories worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">HIPAA-Ready Architecture</h3>
            <p className="text-muted-foreground mb-4">
              Built with security controls designed to support US Health Insurance Portability and Accountability Act (HIPAA) requirements for patient data protection.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>End-to-end encryption for protected health information</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Role-based access control system</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Detailed audit logging capabilities</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">CAP & CLIA Support</h3>
            <p className="text-muted-foreground mb-4">
              Designed to help laboratories meet College of American Pathologists (CAP) and Clinical Laboratory Improvement Amendments (CLIA) requirements.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Built-in quality control workflow management</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Proficiency testing documentation and tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Regulatory compliance reporting capabilities</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Lock className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">GDPR-Compatible Features</h3>
            <p className="text-muted-foreground mb-4">
              Built with data privacy features to support European Union General Data Protection Regulation (GDPR) requirements for EU-based laboratories.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Data export and erasure capabilities</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Patient consent tracking and management</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Data processing documentation tools</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Globe2 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">HL7 & FHIR Integration</h3>
            <p className="text-muted-foreground mb-4">
              Designed to support international healthcare data exchange standards for seamless interoperability with EHR/EMR systems globally.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>HL7 v2.x messaging protocol support</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>FHIR R4 resource compatibility</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>ICD-10 & LOINC coding system integration</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">ISO 15189 Alignment</h3>
            <p className="text-muted-foreground mb-4">
              Built with quality management features to help laboratories working towards ISO 15189 accreditation for medical laboratory excellence.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Structured quality management processes</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Document version control and management</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Non-conformance and corrective action tools</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Global Deployment Ready</h3>
            <p className="text-muted-foreground mb-4">
              Designed for international deployment with configurable features to adapt to different regional requirements and languages.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Multi-language interface capability</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Configurable date, time, and measurement formats</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Customizable reporting templates</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-card border-2 border-primary/20 rounded-2xl p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Designed for Laboratories Worldwide</h3>
              <p className="text-muted-foreground text-lg mb-6">
                ConferLabs is built to serve diagnostic laboratories across diverse healthcare markets including North America, Europe, Middle East, Asia-Pacific, and Africa.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>United States</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>United Kingdom</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>European Union</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Middle East</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Singapore</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Australia</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>South Africa</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Canada</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-6xl font-bold text-primary mb-2">50+</div>
              <div className="text-xl font-semibold mb-1">Countries Supported</div>
              <div className="text-muted-foreground">Serving laboratories on 6 continents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
