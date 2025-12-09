import { Cloud, DollarSign, TrendingUp, Zap, Shield, Users, BarChart3, Clock, Server, Sparkles } from "lucide-react";

export default function CloudBusinessBenefits() {
  return (
    <section className="py-16 sm:py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Cloud className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Cloud-Based Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
            Transform Your Laboratory Economics
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Cloud-based LIS delivers measurable financial and operational advantages across all laboratory types
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <DollarSign className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Zero Capital Investment</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Eliminate upfront hardware and server costs. No need to purchase expensive infrastructure or dedicated IT equipment.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>No server purchase or maintenance costs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Predictable monthly subscription pricing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Convert CapEx to OpEx for better cash flow</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Scale as You Grow</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Pay only for what you use. Easily add users, locations, or test volumes without expensive upgrades or migrations.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Add users and locations in minutes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Handle seasonal volume spikes effortlessly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Reduce costs during slower periods</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Zap className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Rapid Deployment</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Go live in days, not months. No lengthy installation processes or complex on-premise setup required.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Onboard in 3-5 days vs. 3-6 months traditional</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Start generating ROI immediately</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Remote training and support included</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Enterprise-Grade Security</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Bank-level security without the cost of dedicated security staff. Automatic backups and disaster recovery included.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>256-bit encryption for all data</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Automated daily backups at no extra cost</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>99.9% uptime SLA guarantee</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Work from Anywhere</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Access your LIS from any device, anywhere. Enable pathologists, technicians, and staff to work remotely or across multiple sites.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Secure access from home, office, or on-the-go</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Real-time collaboration across locations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Mobile app for iOS and Android</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Always Up-to-Date</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Automatic updates with new features, security patches, and compliance requirements at no additional cost.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Quarterly feature releases included</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Zero downtime for updates</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Regulatory compliance updates automatic</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Server className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Reduced IT Overhead</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Eliminate need for dedicated IT staff to manage servers, backups, updates, and security. We handle all infrastructure.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Save ₹5-15 lakhs annually on IT staffing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>24/7 monitoring and support included</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>No server room or cooling costs</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <BarChart3 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Advanced Analytics</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Real-time business intelligence and reporting tools that would cost lakhs with traditional systems.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Live dashboards for revenue and volumes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Custom reports in minutes, not days</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Predictive analytics for inventory</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-xl border border-border/50 bg-card hover-elevate transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Clock className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Faster TAT, Higher Revenue</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Cloud-based automation reduces turnaround time, enabling more tests per day and happier referring physicians.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>30-40% reduction in average TAT</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Process 25-30% more samples daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Increase doctor referrals with reliability</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Complete Cost Breakdown: Cloud vs. Traditional LIS
              </h3>
              <p className="text-muted-foreground text-base sm:text-lg mb-6">
                See how cloud-based LIS eliminates hidden costs and delivers 60-70% cost savings over 3 years
              </p>
            </div>
            <div className="text-center lg:text-right">
              <div className="inline-block bg-background rounded-xl border border-border/50 p-6">
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">60-70%</div>
                <div className="text-sm text-muted-foreground">Total Cost Savings</div>
                <div className="text-xs text-muted-foreground mt-1">Over 3 Years</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-background/80 rounded-xl border border-border/50 p-6">
              <h4 className="font-semibold text-lg mb-4 text-destructive">Traditional On-Premise LIS Costs</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Server hardware & setup</span>
                  <span className="font-medium">₹8-15 lakhs</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Software license (perpetual)</span>
                  <span className="font-medium">₹12-25 lakhs</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Annual IT staff salaries</span>
                  <span className="font-medium">₹6-12 lakhs/yr</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Annual maintenance (AMC)</span>
                  <span className="font-medium">₹3-6 lakhs/yr</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Electricity & cooling</span>
                  <span className="font-medium">₹2-4 lakhs/yr</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Upgrades every 3-5 years</span>
                  <span className="font-medium">₹10-20 lakhs</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-base">
                  <span>3-Year Total</span>
                  <span className="text-destructive">₹50-95 lakhs</span>
                </div>
              </div>
            </div>

            <div className="bg-background/80 rounded-xl border border-primary/50 p-6">
              <h4 className="font-semibold text-lg mb-4 text-primary">ConferLabs Cloud LIS Costs</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Server hardware & setup</span>
                  <span className="font-medium">₹0</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Software license</span>
                  <span className="font-medium">₹0</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Annual IT staff salaries</span>
                  <span className="font-medium">₹0</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Monthly subscription (avg)</span>
                  <span className="font-medium">₹40,000-80,000/mo</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">All updates & maintenance</span>
                  <span className="font-medium">Included</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-border/30">
                  <span className="text-muted-foreground">Infrastructure costs</span>
                  <span className="font-medium">Included</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-base">
                  <span>3-Year Total</span>
                  <span className="text-primary">₹15-30 lakhs</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-start gap-3">
              <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <span className="font-semibold">Conservative Estimate:</span> Mid-sized diagnostic center (500-1000 tests/day) saves ₹35-65 lakhs over 3 years by choosing cloud-based LIS. This excludes additional revenue gains from faster TAT and increased capacity.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
