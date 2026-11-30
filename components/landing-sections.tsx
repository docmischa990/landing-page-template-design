import type { CSSProperties } from "react";
import { FilmCarousel } from "./film-carousel";
export function Hero({
  theme,
  paused,
}: {
  theme: "light" | "dark";
  paused: boolean;
}) {
  return (
    <section className="hero">
      <span className="eyebrow">
        EDITABLE LANDING PAGE / TEMPLATE DESIGN
      </span>
      <div className="hero-row">
        <h1>
          A landing page
          <br />
          template for <span className="accent-word">your story.</span>
        </h1>
        <p>
          A cinematic, motion-led layout for introducing a product, studio, or service.
          Replace every sample section with your own story, visuals, and links.
        </p>
      </div>
      <div className="actions">
        <a className="btn access" href="#contact">
          Make it yours <span aria-hidden="true">↗</span>
        </a>
        <a className="plain" href="#workflow">
          Explore the sections <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="hero-facts">
        <span>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M3 7h26M3 14h11v7H3zM18 14h11v7H18zM3 27h26"></path>
            <path className="icon-detail" d="m13 3 3 4 3-4zM16 7v22"></path>
          </svg>
          A flexible layout for your next project
        </span>
        <span>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M3 4h26v19H3zM11 28h10M16 23v5"></path>
            <path className="icon-detail" d="m12 9 8 4.5-8 4.5z"></path>
          </svg>
          Replace the sample content with your own.
        </span>
      </div>
      <FilmCarousel theme={theme} paused={paused} />
    </section>
  );
}
export function ProductSummary() {
  return (
    <section className="product-summary section" id="product">
      <div className="section-head">
        <div>
          <span className="eyebrow">A FLEXIBLE PAGE STRUCTURE</span>
          <h2>
            The work. <span className="section-accent">The feedback.</span>
            <br />
            The decision. Together.
          </h2>
        </div>
        <p>
          Use these adaptable sections to explain what you offer and why it matters.
        </p>
      </div>
      <div className="capability-list">
        <article>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M3 11V7h10l3 4h13v15H3z"></path>
            <path className="icon-detail" d="M9 16h5v5H9zM18 16h5v5h-5z"></path>
          </svg>
          <div>
            <h3>Introduce the idea</h3>
            <p>
              Lead with a clear message, a supporting detail, and a strong visual.
            </p>
          </div>
        </article>
        <article>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M11 4H4v7m17-7h7v7M4 21v7h7m17-7v7h-7M10 10h13v9h-6l-5 4v-4h-2z"></path>
            <path className="icon-detail" d="M14 14h5"></path>
          </svg>
          <div>
            <h3>Show how it works</h3>
            <p>
              Use an interactive demonstration or short sequence to make the story tangible.
            </p>
          </div>
        </article>
        <article>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M5 3h15l6 6v20H5zM20 3v7h6"></path>
            <path className="icon-detail" d="m10 19 4 4 8-9"></path>
          </svg>
          <div>
            <h3>Share useful details</h3>
            <p>
              Present benefits, process steps, or example information in an easy-to-scan format.
            </p>
          </div>
        </article>
        <article>
          <svg
            aria-hidden="true"
            className="vl-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.65"
            viewBox="0 0 32 32"
          >
            <path d="M3 18h8l2 4h6l2-4h8v10H3z"></path>
            <path className="icon-detail" d="M16 3v14m-5-5 5 5 5-5"></path>
          </svg>
          <div>
            <h3>Invite the next step</h3>
            <p>
              Give visitors one clear action and point it to your own destination.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
export function TemplateStory() {
  return (
    <section className="section studio-origin" id="about">
      <div>
        <span className="eyebrow">
          A STARTING POINT FOR YOUR STORY
        </span>
        <h2>
          Designed as a template.
          <br />
          <span className="section-accent">Ready for your content.</span>
        </h2>
      </div>
      <div>
        <p>
          This page is a landing page template design. Its layout, visual direction, and motion are ready to adapt to your own project.
        </p>
        <p>
          Replace the sample wording, logos, links, and placeholder media before using it as your own.
        </p>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section className="contact-strip" id="contact">
      <div>
        <span className="eyebrow">MAKE THE TEMPLATE YOURS</span>
        <h2>
          Start with your story
          <br />
          <span className="section-accent">and make it your own.</span>
        </h2>
      </div>
      <div>
        <p>
          Customize the content, add your brand assets, and connect the call to action to your destination.
        </p>
        <a className="btn secondary" href="#contact">
          Make it yours ↗
        </a>
        <a className="contact-link" href="#contact">
          Replace with your contact link →
        </a>
      </div>
    </section>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <span className="eyebrow">A TEMPLATE READY FOR YOUR NEXT IDEA.</span>
      <div className="cta-grid">
        <h2>
          Make it yours.
          <br />
          Tell your story.
        </h2>
        <div>
          <p>
            A flexible, media-led page structure with animated demonstrations and editable sample content.
          </p>
          <a className="btn access" href="#contact">
            Make it yours ↗
          </a>
        </div>
      </div>
    </section>
  );
}
export function PlannedCapabilities() {
  return (
    <aside className="planned">
      <strong>Template notes</strong>
      <p>
        Sample sections and interactions are illustrative. Update the wording and connect each link to your own content.
      </p>
    </aside>
  );
}
export function Footer({ onCredits }: { onCredits: () => void }) {
  return (
    <footer className="site-footer wrap">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#main">
            Studio<span className="brand-dot">.</span>
          </a>
          <p>Landing page template design. Replace this text with your project summary.</p>
          <p className="maker">
            Template design · Editable sample content
          </p>
        </div>
        <nav aria-label="Template navigation">
          <h3>Product</h3>
          <a href="#workflow">Sections</a>
          <a href="#insights">Examples</a>
          <a href="#product">Overview</a>
          <a href="#premiere">Timeline visual</a>
          <a href="#contact">Contact</a>
        </nav>
        <nav aria-label="Page links">
          <h3>Explore</h3>
          <a href="#workflow">Template notes</a>
          <a href="#premiere">Motion examples</a>
          <a href="#contact">Contact details</a>
          <a href="#about">About this template</a>
          <a href="#contact">Replace with your contact link →</a>
        </nav>
        <nav aria-label="Template links">
          <h3>Get started</h3>
          <a href="#contact">Make it yours ↗</a>
          <a href="#main">Back to top ↗</a>
          <a href="#about">About this page ↗</a>
          <a href="#contact">Contact ↗</a>
          <a href="#contact">Talk about your workflow</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Studio · Landing page template design</span>
        <span>A media-led landing page template.</span>
        <button className="credits-button" onClick={onCredits}>
          Assets &amp; credits
        </button>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
