import type { Metadata } from "next";
import Link from "next/link";
import { siteName, siteTagline } from "../site-config";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms",
  description:
    "Read Llywellyn Labs privacy, terms of use, refund and freelance project policies.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Privacy Policy & Terms | Llywellyn Labs",
    description:
      "Privacy, terms of use, refund and freelance project policies for Llywellyn Labs.",
    url: "/terms",
    siteName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteName} — ${siteTagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy & Terms | Llywellyn Labs",
    description:
      "Privacy, terms of use, refund and freelance project policies for Llywellyn Labs.",
    images: ["/og-image.jpg"],
  },
};

export default function TermsPage() {
  return (
    <div className="terms-page">
      <header className="topbar wrap">
        <Link href="/" aria-label="Llywellyn Labs home"><img src="/logo.png" alt="Llywellyn Labs" draggable={false} /></Link>
        <Link className="back" href="/">Back to home <i className="bx bx-link-external icon-arrow" aria-hidden="true" /></Link>
      </header>
      <main>
        <section className="legal-hero">
          <div className="wrap">
            <p className="eyebrow">Llywellyn Labs / Legal</p>
            <h1>Privacy Policy<br /><em>&amp; Terms of Use.</em></h1>
            <p className="updated">Effective date: 19 May 2025 · Version 1.2</p>
          </div>
        </section>
        <div className="content wrap">
          <section>
            <h2>Privacy Policy</h2>
            <p>This Privacy Policy describes how Llywellyn Labs and its associates (collectively “Llywellyn Labs”, “we”, “our”, “us”) collect, use, share, protect or otherwise process information and personal data through <a href="https://lsanalab.xyz/">https://lsanalab.xyz/</a> (the “Platform”). Certain sections may be browsed without registering. We do not offer products or services under this Platform outside India, and personal data will primarily be stored and processed in India.</p>
            <p>By visiting the Platform, providing information or using a service, you agree to this Privacy Policy, the Terms of Use and applicable service terms. You agree to be governed by the laws of India, including applicable provisions of the Information Technology Act, 2000, the SPDI Rules, 2011 and the Digital Personal Data Protection Act, 2023. If you do not agree, please do not use the Platform.</p>
            <h3>Collection</h3>
            <p>We may collect personal data including name, date of birth, address, phone, email, payment details, biometric data with consent, and behavioural data tracked through cookies and analytics tools. You may choose not to provide information, but some features may then be unavailable.</p>
            <h3>Usage</h3>
            <p>Personal data may be used to provide services, improve user experience, assist partners, resolve disputes, conduct marketing with opt-out options, detect fraud and comply with legal obligations.</p>
            <h3>Sharing</h3>
            <p>Data may be shared with internal associates, partners, service providers, government agencies when legally required, and for legal enforcement. Third-party partners’ privacy policies apply when they collect data directly.</p>
            <h3>Security, deletion and retention</h3>
            <p>We use industry-standard security measures including TLS encryption and secure servers, and may offer two-factor authentication. You may request deletion by contacting us. Data is retained as long as needed for service purposes or legal compliance, typically no longer than three years unless anonymised or needed to prevent fraud.</p>
            <h3>Your rights and consent</h3>
            <p>You may access, correct and update your personal data through available Platform tools or by contacting us. By using the Platform or providing data, you consent to processing. You may manage or withdraw consent by contacting us; withdrawal may affect service availability.</p>
            <h3>Changes</h3>
            <p>We may update this Policy and will notify significant changes as required by law.</p>
          </section>
          <section>
            <h2>Terms &amp; Conditions / Terms of Use</h2>
            <p>This document is an electronic record under the Information Technology Act, 2000 and related rules and requires no physical or digital signatures. It is published for the Website <a href="https://lsanalab.xyz/">https://lsanalab.xyz/</a> and related platforms. The Platform is owned by Llywellyn Labs and registered at India.</p>
            <p>Use of the Platform means you agree to these Terms. You must provide accurate information, use the Platform lawfully, pay applicable charges, and accept responsibility for your activity. Platform content is proprietary; unauthorised use may lead to legal action. We make no warranty regarding the accuracy or suitability of content, and use of services is at your own risk. Third-party links are governed by their own terms.</p>
            <p>Transactions may create legally binding agreements. You agree to indemnify Llywellyn Labs from claims arising from your actions. Liability is capped at ₹100 or the amount paid, whichever is applicable. We are not liable for force majeure events. These Terms are governed by Indian law and disputes are subject to the courts in India.</p>
          </section>
          <section>
            <h2>Refund Policy</h2>
            <p>All sales are final and non-refundable except in cases of duplicate payment caused by technical error, undelivered service as per agreement, or unauthorised transactions reported within three days.</p>
            <p>To request a refund, email <a href="mailto:support@lsanalab.xyz">support@lsanalab.xyz</a> with transaction details and the reason. We respond within seven working days; approved refunds are credited to the original payment method within ten business days. We reserve the right to deny requests that do not meet these criteria.</p>
          </section>
          <section>
            <h2>Contact Us</h2>
            <p><strong>LLYWELLYN SANA THAOROIJAM</strong><br />Email: <a href="mailto:contact@lsanalab.xyz">contact@lsanalab.xyz</a><br />Phone: +91-9774226815<br />Address: India, 795001, India</p>
          </section>
          <section className="client-terms">
            <h2>Project Client Terms</h2>
            <p>These terms apply specifically to freelance projects booked with Llywellyn Labs. They supplement the Privacy Policy, Terms of Use and any written proposal or project agreement.</p>
            <h3>Scope and deliverables</h3>
            <p>Each project is defined by a written scope covering deliverables, milestones, timeline, fees, included revisions and client responsibilities. Work outside the agreed scope may require a revised quote or written approval.</p>
            <h3>Process and feedback</h3>
            <p>Projects begin once the scope is approved and any required deposit, content or access is received. Feedback should be consolidated and provided within the agreed review window. Delayed feedback, missing content or delayed approvals may move delivery dates.</p>
            <h3>Payment and cancellation</h3>
            <p>Payment milestones are stated in the project quote. Work may pause when an invoice is overdue. If a project is cancelled, the client remains responsible for work completed, approved expenses and any non-cancellable third-party costs up to the cancellation date.</p>
            <h3>Client materials and approvals</h3>
            <p>The client is responsible for the accuracy and legality of supplied copy, images, logos, accounts and other materials, and confirms they have permission to use them. Client approval confirms that the deliverable is ready for the next stage or launch.</p>
            <h3>Ownership and portfolio use</h3>
            <p>After full payment, final agreed deliverables transfer to the client unless the project agreement says otherwise. Working files, unused concepts, tools and reusable processes remain with Llywellyn Labs unless separately agreed. We may display completed work in our portfolio and social channels unless confidentiality is agreed in writing before publication.</p>
            <h3>Third-party tools and assets</h3>
            <p>Third-party fonts, stock assets, hosting, plugins, software and platform accounts remain subject to their own licences, fees and terms. We are not responsible for changes, outages or restrictions imposed by third-party providers.</p>
            <h3>Project limitation</h3>
            <p>Unless otherwise agreed in writing, the project liability cap is the amount paid for the relevant project. Nothing in these terms excludes liability that cannot legally be excluded under applicable law.</p>
          </section>
        </div>
      </main>
      <footer className="site-footer wrap">
        <div className="footer-main">
          <span>© 2026 Llywellyn Labs</span><span>Create. Explore. Expand. Conquer.</span>
          <a className="social-link" href="https://www.instagram.com/thllywellyn/" target="_blank" rel="noopener noreferrer">Instagram <i className="bx bx-link-external icon-arrow" aria-hidden="true" /></a>
        </div>
        <div className="footer-legal"><Link href="/terms">Terms &amp; Conditions</Link><a href="#top">Back to top <i className="bx bx-up-arrow-alt icon-arrow" aria-hidden="true" /></a></div>
      </footer>
    </div>
  );
}
