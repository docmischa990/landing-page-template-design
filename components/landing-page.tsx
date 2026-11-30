"use client";

import { useEffect, useRef, useState } from "react";
import {
  Hero,
  ProductSummary,
  TemplateStory,
  Contact,
  Closing,
  PlannedCapabilities,
  Footer,
} from "./landing-sections";
import { ReviewPlayer } from "./review-player";
import { Workflow } from "./workflow";
import { ReportsDemo } from "./reports-demo";
import { PremiereDemo } from "./premiere-demo";
import { ReviewStory } from "./review-story";

export function LandingPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  // The server renders a still page; animation is enabled only after checking preferences.
  const [paused, setPaused] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const credits = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [paused]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const fraction =
        scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight);
      if (progress.current)
        progress.current.style.transform = `scaleX(${fraction})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const elements = [
      ...document.querySelectorAll<HTMLElement>(".section, .closing"),
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    for (const el of elements) {
      if (el.getBoundingClientRect().top > innerHeight)
        el.classList.add("reveal-pending");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, [paused]);

  const navigation = (
    <>
      <a href="#workflow" onClick={() => setMenuOpen(false)}>
        Workflow
      </a>
      <a href="#insights" onClick={() => setMenuOpen(false)}>
        Insights
      </a>
      <a href="#product" onClick={() => setMenuOpen(false)}>
        Product overview
      </a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>
        Contact
      </a>
    </>
  );

  return (
    <>
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="wrap nav">
        <a className="brand" href="#main" aria-label="Landing page template home">
          Studio
        </a>
        <nav aria-label="Main" className="nav-links">
          {navigation}
        </nav>
        <button
          className="theme"
          type="button"
          onClick={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title="Switch theme"
        >
          {theme === "dark" ? "◐" : "◑"}
        </button>
        <a className="btn secondary access" href="#contact">
          Make it yours
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      <nav
        id="mobile-navigation"
        className="wrap mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            document
              .querySelector<HTMLButtonElement>(".mobile-menu-button")
              ?.focus();
          }
        }}
      >
        {navigation}
        <a href="#contact">Make it yours</a>
      </nav>
      <main className="wrap" id="main">
        <Hero theme={theme} paused={paused} />
        <ReviewPlayer paused={paused} />
        <div className="caption">
          <span>LANDING PAGE TEMPLATE / FICTIONAL SAMPLE CONTENT</span>
          <span>01 / EDITABLE DEMONSTRATION</span>
        </div>
        <Workflow />
        <ProductSummary />
        <ReportsDemo paused={paused} />
        <PremiereDemo paused={paused} />
        <ReviewStory paused={paused} />
        <TemplateStory />
        <PlannedCapabilities />
        <Contact />
        <Closing />
      </main>
      <Footer onCredits={() => credits.current?.showModal()} />
      <dialog
        ref={credits}
        className="dialog"
        aria-labelledby="credits-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const r = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < r.left ||
              event.clientX > r.right ||
              event.clientY < r.top ||
              event.clientY > r.bottom
            )
              event.currentTarget.close();
          }
        }}
      >
        <button
          className="x"
          aria-label="Close credits"
          onClick={() => credits.current?.close()}
        >
          ×
        </button>
        <h2 id="credits-title">Assets &amp; credits.</h2>
        <p>
          Sample film and posters are local placeholders. Replace them with media you have permission to publish.
        </p>
        <ul>
          <li>Sample video and poster assets are excluded from the public template repository.</li>
          <li>Review and replace all sample copy, links, and media before publishing.</li>
        </ul>
        <p>
          <a href="/licenses/THIRD-PARTY-NOTICES.txt">Source notices</a>
        </p>
        <button className="btn" onClick={() => credits.current?.close()}>
          Back to the page
        </button>
      </dialog>
      <button
        className="motion-toggle"
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </>
  );
}
