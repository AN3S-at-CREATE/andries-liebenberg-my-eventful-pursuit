import { Section } from "@/components/shared/section";
import { facts } from "@/data/facts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Seo } from "@/components/seo/Seo";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Privacy Policy | AN3S — Andries Liebenberg"
        description="How AN3S (Andries Liebenberg) collects, uses, retains, and protects your personal information in line with South Africa's POPIA requirements."
        path="/privacy"
      />
      <Navbar />
      <main>

      <Section className="relative overflow-hidden">
        <div>
          <MotionReveal>
            <div className="text-center mb-12">
              <Badge variant="glow-primary" className="mb-4">Legal</Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                Privacy Policy
              </h1>
              <p className="text-muted-foreground">
                Last updated: January 2027
              </p>
            </div>
          </MotionReveal>

          <div className="divider-primary mb-12" />

          <MotionReveal className="h-full" delay={0.1}>
            <Card className="glass p-8 mb-8" glow="primary">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                1. Information We Collect
              </h2>
              <p className="text-muted-foreground">
                We collect information you provide directly to us, such as when you fill out a contact form,
                request information, or communicate with us. This may include your name, email address,
                company, chosen service, industry, goal, and message. For abuse prevention and rate limiting,
                IP addresses are converted into one-way SHA-256 hashes before processing or storage — raw IP
                addresses are not logged or stored.
              </p>
            </Card>
          </MotionReveal>

          <MotionReveal className="h-full" delay={0.2}>
            <Card className="glass p-8 mb-8" glow="secondary">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                2. How We Use &amp; Retain Your Information
              </h2>
              <p className="text-muted-foreground mb-3">
                We use the information we collect to respond to your enquiries, provide services you request,
                and improve our services. We do not sell your personal information to third parties.
              </p>
              <p className="text-muted-foreground">
                <strong>Retention schedule:</strong> Contact enquiries are retained for up to 24 months from
                the last correspondence (or sooner upon your deletion request), unless a longer period is
                required for an active engagement or South African statutory recordkeeping.
              </p>
            </Card>
          </MotionReveal>

          <div className="divider-secondary mb-8" />

          <MotionReveal className="h-full" delay={0.3}>
            <Card className="glass p-8 mb-8" glow="primary">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                3. POPIA Compliance &amp; Data Subject Requests
              </h2>
              <p className="text-muted-foreground mb-3">
                We comply with the Protection of Personal Information Act (POPIA) of South Africa.
                You have the right to request access to, correction of, export of, or deletion of your
                personal information at any time (Data Subject Access Request / DSAR).
              </p>
              <p className="text-muted-foreground">
                To submit a request, email our Information Officer at {facts.email.value} with the subject
                line &ldquo;POPIA Request&rdquo;. We aim to respond within 30 days.
              </p>
            </Card>
          </MotionReveal>

          <MotionReveal className="h-full" delay={0.4}>
            <Card className="glass p-8" glow="secondary">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                4. Information Officer &amp; Contact
              </h2>
              <p className="text-muted-foreground">
                Information Officer: Andries Liebenberg (AN3S). For any privacy-related questions or
                complaints, contact {facts.email.value} or {facts.whatsapp.value}. If unresolved, you may
                also contact the Information Regulator (South Africa).
              </p>
            </Card>
          </MotionReveal>
        </div>
      </Section>

      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Privacy;
