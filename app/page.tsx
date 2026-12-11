import type { Metadata } from "next";
import Link from "next/link";
import HomeEffects from "./HomeEffects";
import {
  siteDescription,
  siteDefaultTitle,
  siteName,
  siteTagline,
} from "./site-config";

export const metadata: Metadata = {
  title: {
    absolute: siteDefaultTitle,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteDefaultTitle,
    description: siteDescription,
    url: "/",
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
    title: siteDefaultTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Llywellyn Labs home">
          <img src="/logo.png" alt="Llywellyn Labs" draggable={false} />
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a className="nav-cta" href="mailto:contact@lsanalab.xyz">Start a project <span><i className="bx bx-link-external icon-arrow" aria-hidden="true" /></span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot"></span> Freelance digital studio · India</p>
            <h1>Make your<br /><em>next move</em><br />look good.</h1>
            <p className="hero-lede">Llywellyn Labs helps small businesses and bold ideas show up clearly online — from first click to final frame.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:contact@lsanalab.xyz?subject=Project%20enquiry">Let&apos;s work together <span><i className="bx bx-link-external icon-arrow" aria-hidden="true" /></span></a>
              <a className="text-link" href="#services">Explore services <span><i className="bx bx-down-arrow-alt icon-arrow" aria-hidden="true" /></span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="grid-lines"></div>
            <div className="art-label label-top">BUILD / REFINE / LAUNCH</div>
            <img className="art-logo" src="/favicon.svg" alt="" draggable={false} />
            <div className="art-label label-bottom">EST. 2024 — LLYWELLYN LABS</div>
          </div>
        </section>

        <section className="intro section-shell">
          <p className="eyebrow">01 / The studio</p>
          <div className="intro-layout">
            <h2>Small team energy.<br /><span>Big picture thinking.</span></h2>
            <div className="intro-copy">
              <p>One freelance partner for the digital work that keeps your brand moving. Strategy, design and execution — considered as one thing.</p>
              <p className="muted">Clear briefs. Thoughtful work. No agency fog.</p>
            </div>
          </div>
        </section>

        <section id="services" className="services section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / What we do</p>
              <h2>One studio.<br /><span>Many ways in.</span></h2>
            </div>
            <p className="heading-note">These are starting points,<br />not fixed boxes.</p>
          </div>
          <div className="service-grid">
            <article className="service-card service-card-dark">
              <span className="service-number">01</span><h3>Web<br />development</h3>
              <p>Responsive websites and custom digital spaces that make your business easy to find, trust and choose.</p>
              <div className="service-tags"><span>Landing pages</span><span>Business sites</span><span>Custom builds</span></div>
            </article>
            <article className="service-card">
              <span className="service-number">02</span><h3>UI/UX<br />design</h3>
              <p>Clear flows, useful interfaces and thoughtful product experiences that feel as good as they work.</p>
              <div className="service-tags"><span>User flows</span><span>Wireframes</span><span>Interface design</span></div>
            </article>
            <article className="service-card">
              <span className="service-number">03</span><h3>Graphic<br />design</h3>
              <p>Visual systems and campaign pieces that give your ideas a consistent, memorable point of view.</p>
              <div className="service-tags"><span>Social posts</span><span>Presentations</span><span>Print &amp; digital</span></div>
            </article>
            <article className="service-card">
              <span className="service-number">04</span><h3>Brand<br />identity</h3>
              <p>The details that make your brand feel like you — from the first mark to the full visual language.</p>
              <div className="service-tags"><span>Logo design</span><span>Colour &amp; type</span><span>Brand kits</span></div>
            </article>
            <article className="service-card">
              <span className="service-number">05</span><h3>Media</h3>
              <p>Content that keeps people watching, scrolling and remembering your brand after they leave.</p>
              <div className="service-tags"><span>Video editing</span><span>Social media</span><span>Motion content</span></div>
            </article>
          </div>
        </section>

        <section className="process section-shell">
          <p className="eyebrow">03 / How it works</p>
          <div className="process-grid">
            <div><span>01</span><h3>Say hello</h3><p>Tell us what you&apos;re building, fixing or figuring out.</p></div>
            <div><span>02</span><h3>Get a clear plan</h3><p>We scope the work, agree on the direction and share a fixed quote.</p></div>
            <div><span>03</span><h3>Make it happen</h3><p>You get thoughtful work, regular updates and a finished thing to be proud of.</p></div>
          </div>
        </section>

        <section className="contact section-shell">
          <div className="contact-card">
            <i className="contact-arrow bx bx-link-external" aria-hidden="true" />
            <p className="eyebrow">04 / Your next move</p>
            <h2>Have an idea?<br /><em>Let&apos;s make it real.</em></h2>
            <a className="button button-light" href="mailto:contact@lsanalab.xyz?subject=Project%20enquiry">contact@lsanalab.xyz <span><i className="bx bx-link-external icon-arrow" aria-hidden="true" /></span></a>
            <p className="contact-meta">India</p>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <span>© 2026 Llywellyn Labs</span><span>Create. Explore. Expand. Conquer.</span>
          <a className="social-link" href="https://www.instagram.com/thllywellyn/" target="_blank" rel="noopener noreferrer">Instagram <i className="bx bx-link-external icon-arrow" aria-hidden="true" /></a>
        </div>
        <div className="footer-legal">
          <Link href="/terms">Terms &amp; Conditions</Link>
          <a href="#top">Back to top <i className="bx bx-up-arrow-alt icon-arrow" aria-hidden="true" /></a>
        </div>
      </footer>
      <HomeEffects />
    </>
  );
}
