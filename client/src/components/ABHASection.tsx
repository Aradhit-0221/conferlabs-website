import { CheckCircle2, Shield, Smartphone, Link2, Database, Lock, MapPin } from "lucide-react";

export default function ABHASection() {
  return (
    <section className="py-16 sm:py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">For Indian Healthcare Market</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            ABHA & ABDM Integration Ready
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            ConferLabs is designed to integrate with Ayushman Bharat Digital Mission (ABDM), enabling laboratories to connect with India's national health infrastructure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Milestone 1 (M1): ABHA Registration</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Enable creation and verification of ABHA IDs (Ayushman Bharat Health Account) for patients during registration.
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Aadhaar OTP & biometric authentication methods</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Mobile OTP verification for existing ABHA accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>ABHA profile management and card generation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Milestone 2 (M2): Health Information Provider</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Share diagnostic reports and lab results with patients through ABDM's consent-based data exchange framework.
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Link lab reports to patient ABHA accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>FHIR-compliant data format for interoperability</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Patient-controlled consent management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Link2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Milestone 3 (M3): Health Information User</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Retrieve patient medical history from other healthcare providers with explicit patient consent for comprehensive diagnosis.
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Request patient consent through ABDM framework</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Access historical lab results and medical records</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Holistic patient view for better care decisions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="p-8 rounded-2xl bg-card border-2 border-primary/20 shadow-lg">
              <h3 className="text-2xl font-bold mb-6">ABDM Integration Benefits</h3>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">National Health Stack Connectivity</div>
                    <div className="text-sm text-muted-foreground">Designed to connect with India's growing network of 730M+ ABHA accounts and 360,000+ health facilities</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">PM-JAY & Insurance Integration</div>
                    <div className="text-sm text-muted-foreground">Built to support Ayushman Bharat PM-JAY workflows and insurance claim processing</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">Patient-Controlled Data Sharing</div>
                    <div className="text-sm text-muted-foreground">Implements ABDM's consent-based framework with end-to-end encryption protocols</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">FHIR Standards Support</div>
                    <div className="text-sm text-muted-foreground">Built on FHIR (Fast Healthcare Interoperability Resources) for seamless data exchange</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">Future-Ready Architecture</div>
                    <div className="text-sm text-muted-foreground">Designed to adapt to evolving ABDM requirements and government mandates</div>
                  </div>
                </li>
              </ul>

              <div className="pt-6 border-t border-border/50">
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="font-medium">ABDM Integration Ready</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Lock className="w-5 h-5 text-primary" />
                  <span className="font-medium">Built with OWASP Security Standards</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Cost Savings & Revenue Benefits</h3>
            <p className="text-muted-foreground mb-6">
              ABHA/ABDM integration delivers measurable financial advantages for your laboratory
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">₹</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Reduced Administrative Costs</div>
                  <div className="text-sm text-muted-foreground">Save 40-50% on patient registration time and paperwork, reducing staff overhead and operational expenses</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">₹</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Fewer Duplicate Tests</div>
                  <div className="text-sm text-muted-foreground">Access to patient history reduces unnecessary repeat testing by 25-30%, optimizing reagent costs and equipment usage</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">₹</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Faster Insurance Claims</div>
                  <div className="text-sm text-muted-foreground">Digital verification accelerates PM-JAY and insurance claim processing, improving cash flow by 30-40 days</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">₹</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Government Empanelment Benefits</div>
                  <div className="text-sm text-muted-foreground">ABDM compliance enables access to government health schemes and increases referral opportunities from public hospitals</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-primary">₹</span>
                </div>
                <div>
                  <div className="font-semibold mb-1">Digital Record Savings</div>
                  <div className="text-sm text-muted-foreground">Eliminate paper report printing and physical storage costs, saving ₹50-100 per patient record</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-center">ABDM Integration Framework</h3>
            <p className="text-muted-foreground mb-6 text-center">
              ConferLabs is architected to support all three ABDM integration milestones, enabling comprehensive health information exchange as per National Health Authority guidelines
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="px-6 py-3 rounded-lg bg-background border border-border/50">
                <div className="text-2xl font-bold text-primary mb-1">M1</div>
                <div className="text-sm text-muted-foreground">ABHA Creation & Verification</div>
              </div>
              <div className="px-6 py-3 rounded-lg bg-background border border-border/50">
                <div className="text-2xl font-bold text-primary mb-1">M2</div>
                <div className="text-sm text-muted-foreground">HIP - Share Lab Reports</div>
              </div>
              <div className="px-6 py-3 rounded-lg bg-background border border-border/50">
                <div className="text-2xl font-bold text-primary mb-1">M3</div>
                <div className="text-sm text-muted-foreground">HIU - Retrieve Records</div>
              </div>
            </div>
            <div className="bg-background/50 border border-border/50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">15-25%</div>
              <div className="text-sm text-muted-foreground">Average operational cost reduction with full ABDM integration</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
