import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for GrowPath Digital",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gp-soft py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gp-navy mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gp-navy-light mb-6">
            Last updated: November 8, 2025
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">1. Acceptance of Terms</h2>
            <p className="text-gp-navy-light mb-4">
              By accessing and using GrowPath Digital's services, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">2. Use License</h2>
            <p className="text-gp-navy-light mb-4">
              Permission is granted to temporarily access the materials (information or software) on GrowPath Digital's website for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">3. Services</h2>
            <p className="text-gp-navy-light mb-4">
              GrowPath Digital provides AI-powered growth systems, digital marketing, and full-stack development services for professional services firms. All services are provided "as is" without warranties of any kind.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">4. Privacy</h2>
            <p className="text-gp-navy-light mb-4">
              Your privacy is important to us. Please review our <a href="/privacy" className="text-gp-teal hover:underline">Privacy Policy</a> to understand how we collect and use your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">5. Limitations</h2>
            <p className="text-gp-navy-light mb-4">
              In no event shall GrowPath Digital or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on GrowPath Digital's website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gp-navy mb-4">6. Contact</h2>
            <p className="text-gp-navy-light mb-4">
              For questions about these Terms of Service, please contact us at{" "}
              <a href="mailto:hello@growpath.digital" className="text-gp-teal hover:underline">
                hello@growpath.digital
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
