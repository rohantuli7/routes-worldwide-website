import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">
            Privacy Policy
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
                1. Introduction
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Routes Worldwide ("we," "our," or "us") is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website or use our services.
              </p>
              <p className="text-slate-600 leading-relaxed">
                This policy is designed in compliance with the Information Technology Act, 2000
                and the Information Technology (Reasonable Security Practices and Procedures and
                Sensitive Personal Data or Information) Rules, 2011 of India.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                2. Information We Collect
              </h2>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                2.1 Personal Information
              </h3>
              <p className="text-slate-600 leading-relaxed mb-3">
                We may collect personal information that you voluntarily provide to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Name and contact details (email address, phone number)</li>
                <li>Company name and designation</li>
                <li>Project requirements and specifications</li>
                <li>Communication preferences</li>
              </ul>

              <h3 className="font-display text-xl font-semibold text-slate-800 mb-3 mt-6">
                2.2 Automatically Collected Information
              </h3>
              <p className="text-slate-600 leading-relaxed mb-3">
                When you visit our website, we may automatically collect:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>IP address and browser information</li>
                <li>Device information and operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website addresses</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>To respond to your inquiries and provide requested services</li>
                <li>To communicate with you about projects and partnerships</li>
                <li>To improve our website and services</li>
                <li>To send you relevant information about our projects and infrastructure solutions</li>
                <li>To comply with legal obligations under Indian law</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                4. Information Sharing and Disclosure
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                We do not sell, trade, or rent your personal information to third parties.
                We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li><strong>With Your Consent:</strong> When you explicitly authorize us to share information</li>
                <li><strong>Service Providers:</strong> With trusted partners who assist in operating our business</li>
                <li><strong>Legal Requirements:</strong> When required by Indian law or legal process</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                5. Data Security
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                We implement appropriate technical and organizational security measures to protect
                your personal information against unauthorized access, alteration, disclosure, or
                destruction, as required under the IT Act, 2000 and applicable rules.
              </p>
              <p className="text-slate-600 leading-relaxed">
                However, no method of transmission over the internet is 100% secure, and we cannot
                guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                6. Data Retention
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We retain personal information only for as long as necessary to fulfill the purposes
                outlined in this Privacy Policy, unless a longer retention period is required by Indian law.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                7. Your Rights
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Under Indian law, you have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Access your personal information held by us</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your information (subject to legal obligations)</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent for data processing</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                8. Cookies and Tracking Technologies
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our website may use cookies and similar technologies to enhance user experience.
                You can control cookie preferences through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                9. Third-Party Links
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for
                the privacy practices of these external sites.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                10. Children's Privacy
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly
                collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                11. International Data Transfers
              </h2>
              <p className="text-slate-600 leading-relaxed">
                As an Indian company working on international projects, data may be transferred outside
                India. We ensure appropriate safeguards are in place for such transfers.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                12. Changes to This Privacy Policy
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We may update this Privacy Policy from time to time. The updated version will be
                indicated by the "Last Updated" date at the top of this page.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                13. Grievance Officer
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                In accordance with the Information Technology Act, 2000, we have appointed a
                Grievance Officer to address your concerns:
              </p>
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Grievance Officer:</strong> Routes Worldwide Privacy Team<br />
                  <strong>Email:</strong> privacy@routesworldwide.com<br />
                  <strong>Address:</strong> Mumbai, Maharashtra, India
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                14. Contact Us
              </h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <p className="text-slate-700">
                  <strong>Routes Worldwide</strong><br />
                  Email: info@routesworldwide.com<br />
                  Phone: +91 (0) 123-456-7890<br />
                  Location: Mumbai, India
                </p>
              </div>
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

export default PrivacyPolicy
