"use client";

import { useEffect, useRef, useState } from "react";

type Film = { title: string; image: string; video: string; type: string };
const films: Film[] = [
  { title: "Sample film 01", image: "coast.jpg", video: "coast.mp4", type: "LANDSCAPE" },
  { title: "Sample film 02", image: "studio.jpg", video: "studio.mp4", type: "STUDIO" },
  { title: "Sample film 03", image: "dance.jpg", video: "dance.mp4", type: "MOVEMENT" },
  { title: "Sample film 04", image: "city.jpg", video: "city.mp4", type: "CITY" },
  { title: "Sample film 05", image: "interior.jpg", video: "interior.mp4", type: "INTERIOR" },
  { title: "Sample film 06", image: "coffee.jpg", video: "coffee.mp4", type: "DETAIL" },
];

export function FilmCarousel({ paused }: { theme: "light" | "dark"; paused: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    const play = visible && !paused && !reducedMotion && !document.hidden;
    for (const video of videoRefs.current) {
      if (!video) continue;
      if (play) video.play().catch(() => {});
      else video.pause();
    }
  }, [paused, reducedMotion, visible]);

  const card = (film: Film, index: number, duplicate = false) => (
    <figure className="film-card" key={`${duplicate ? "copy-" : ""}${film.title}`} aria-hidden={duplicate || undefined}>
      <video
        ref={duplicate ? undefined : (element) => { videoRefs.current[index] = element; }}
        src={`/media/${film.video}`}
        poster={`/media/${film.image}`}
        muted
        loop
        playsInline
        preload={index < 3 && !duplicate ? "metadata" : "none"}
        tabIndex={duplicate ? -1 : undefined}
      />
      <figcaption><span>{film.title}</span><span>{film.type}</span></figcaption>
    </figure>
  );

  return (
    <section className="motion-showcase" ref={sectionRef} aria-label="Animated sample media gallery">
      <div className="carousel-viewport" tabIndex={0} aria-label="Sample media carousel. Hover or focus to pause its movement.">
        <div className="carousel-track">
          {films.map((film, index) => card(film, index))}
          {films.map((film, index) => card(film, index, true))}
        </div>
      </div>
      <div className="motion-caption">
        <span><i aria-hidden="true" /> SAMPLE MEDIA / PLACEHOLDER GALLERY</span>
        <span>Replace with footage you are licensed to use</span>
      </div>
    </section>
  );
}
