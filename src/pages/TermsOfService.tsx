import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">
            Terms of Service
          </h1>
          <p className="text-slate-300 text-base md:text-lg">
            Last Updated: February 9, 2026
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-rust-600 hover:text-rust-700 font-semibold mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          {/* Content Sections */}
          <div className="bg-white rounded-3xl p-8 md:p-12 border-2 border-slate-200 shadow-sm space-y-8">
            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Welcome to Routes Worldwide. By accessing or using our website and services, you agree
                to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms,
                please do not use our services.
              </p>
              <p className="text-slate-600 leading-relaxed">
                These Terms constitute a legally binding agreement between you and Routes Worldwide,
                a company operating under the laws of India.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                2. Company Information
              </h2>
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Routes Worldwide</strong><br />
                  Registered Office: Mumbai, Maharashtra, India<br />
                  Email: info@routesworldwide.com<br />
                  Phone: +91 (0) 123-456-7890
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                3. Services
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Routes Worldwide provides international infrastructure consulting, project development,
                and technology implementation services. Our services include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Infrastructure project consulting and planning</li>
                <li>Technology partner facilitation</li>
                <li>Sustainable infrastructure solutions</li>
                <li>International collaboration services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                4. Use of Website
              </h2>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                4.1 Permitted Use
              </h3>
              <p className="text-slate-600 leading-relaxed mb-3">
                You may use our website for lawful purposes and in accordance with these Terms.
                You agree not to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Use the website in any way that violates applicable Indian or international laws</li>
                <li>Impersonate or attempt to impersonate Routes Worldwide or its representatives</li>
                <li>Interfere with or disrupt the website or servers</li>
                <li>Attempt to gain unauthorized access to any portion of the website</li>
              </ul>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                4.2 Intellectual Property
              </h3>
              <p className="text-slate-600 leading-relaxed">
                All content on this website, including text, graphics, logos, images, and software,
                is the property of Routes Worldwide and is protected by Indian and international
                copyright laws.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                5. Service Agreements
              </h2>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                5.1 Project Engagement
              </h3>
              <p className="text-slate-600 leading-relaxed mb-3">
                Specific project engagements will be governed by separate written agreements that
                supplement these Terms. In case of conflict, the specific project agreement shall prevail.
              </p>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                5.2 Quotations and Proposals
              </h3>
              <p className="text-slate-600 leading-relaxed">
                All quotations and proposals are valid for 30 days unless otherwise stated and are
                subject to change based on project scope modifications.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                6. Payment Terms
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Payment terms will be specified in individual project agreements. Generally:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Payments are due as per the agreed schedule</li>
                <li>Late payments may incur interest as permitted under Indian law</li>
                <li>All fees are exclusive of applicable taxes (GST, etc.)</li>
                <li>Payment disputes must be raised within 30 days</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                7. Confidentiality
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Both parties agree to maintain confidentiality of proprietary information shared
                during the course of business, in accordance with the Indian Contract Act, 1872.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                To the maximum extent permitted by Indian law:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Routes Worldwide shall not be liable for indirect, incidental, or consequential damages</li>
                <li>Our total liability shall not exceed the fees paid for the specific service</li>
                <li>We do not guarantee uninterrupted or error-free service</li>
                <li>Force majeure events shall excuse performance obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                9. Warranties and Disclaimers
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Routes Worldwide provides services on an "as is" basis. While we strive for excellence:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>We do not warrant that our services will meet all your requirements</li>
                <li>Information provided is for general guidance only</li>
                <li>Third-party content and links are not our responsibility</li>
                <li>Project outcomes depend on multiple factors beyond our control</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                10. Indemnification
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                You agree to indemnify and hold Routes Worldwide harmless from any claims, damages,
                or expenses arising from:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Your use of our services</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                11. Termination
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to terminate or suspend access to our services immediately,
                without prior notice, for conduct that we believe violates these Terms or is harmful
                to other users, us, or third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                12. Governing Law and Jurisdiction
              </h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India.
                Any disputes arising from these Terms shall be subject to the exclusive jurisdiction
                of the courts in Mumbai, Maharashtra, India.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                13. Dispute Resolution
              </h2>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                13.1 Negotiation
              </h3>
              <p className="text-slate-600 leading-relaxed mb-3">
                In the event of any dispute, parties agree to first attempt resolution through
                good faith negotiations.
              </p>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                13.2 Arbitration
              </h3>
              <p className="text-slate-600 leading-relaxed">
                If negotiations fail, disputes shall be resolved through arbitration in Mumbai
                under the Arbitration and Conciliation Act, 1996, with proceedings conducted in English.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                14. Modifications to Terms
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Routes Worldwide reserves the right to modify these Terms at any time. Changes will
                be effective immediately upon posting on the website. Continued use of our services
                constitutes acceptance of modified Terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                15. Severability
              </h2>
              <p className="text-slate-600 leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid under Indian
                law, that provision shall be limited or eliminated to the minimum extent necessary,
                and the remaining provisions shall remain in full force.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                16. Entire Agreement
              </h2>
              <p className="text-slate-600 leading-relaxed">
                These Terms, together with our Privacy Policy and any specific project agreements,
                constitute the entire agreement between you and Routes Worldwide regarding the use
                of our services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                17. Contact Information
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                For questions about these Terms, please contact us:
              </p>
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Routes Worldwide</strong><br />
                  Email: legal@routesworldwide.com<br />
                  Phone: +91 (0) 123-456-7890<br />
                  Address: Mumbai, Maharashtra, India
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                18. Compliance
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Routes Worldwide operates in compliance with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Information Technology Act, 2000</li>
                <li>Indian Contract Act, 1872</li>
                <li>Companies Act, 2013</li>
                <li>Goods and Services Tax (GST) laws</li>
                <li>Other applicable Indian regulations</li>
              </ul>
            </section>
          </div>

          {/* Back Link Bottom */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-rust-600 hover:text-rust-700 font-semibold mt-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-slate-200 py-8 mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Routes Worldwide. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default TermsOfService
