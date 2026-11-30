"use client";
import { useEffect, useRef, useState } from "react";
export function ReviewStory({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const p = paused
        ? 0
        : Math.max(
            0,
            Math.min(
              1,
              -el.getBoundingClientRect().top /
                Math.max(1, el.offsetHeight - innerHeight),
            ),
          );
      el.style.setProperty("--story-progress", String(p));
      setStep(Math.min(2, Math.floor(p * 3)));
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
  }, [paused]);
  return (
    <section className="scroll-story" ref={ref}>
      <div className="story-pin">
        <div className="story-copy">
          <span className="eyebrow">A STORY IN MOTION</span>
          <h2>
            Show the idea.
            <br />
            <span className="section-accent">Add useful detail.</span>
            <br />
            Guide the visitor.
          </h2>
          <p>
            This pinned scroll sequence is an editable visual example. Replace the text and media to fit your story.
          </p>
          <ol className="story-steps">
            <li className={step === 0 ? "active" : ""}>01 / Intro</li>
            <li className={step === 1 ? "active" : ""}>02 / Details</li>
            <li className={step === 2 ? "active" : ""}>03 / Next step</li>
          </ol>
        </div>
        <div className="story-stage">
          <img
            alt="Placeholder sample media"
            src="/media/dance.jpg"
            loading="lazy"
            decoding="async"
          />
          <div className="story-note">
            <span className="mono">
              {
                ["01 / INTRO", "02 / DETAILS", "03 / NEXT STEP"][
                  step
                ]
              }
            </span>
            <p>
              {
                [
                  "Lead with a concise introduction.",
                  "Make the key detail easy to understand.",
                  "End with a clear next step.",
                ][step]
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
