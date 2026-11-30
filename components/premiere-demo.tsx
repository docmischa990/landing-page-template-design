"use client";
import type { CSSProperties } from "react";
import { useDemoCycle } from "./use-demo-cycle";
export function PremiereDemo({ paused }: { paused: boolean }) {
  const { ref, phase: cycle } = useDemoCycle(4, 2300, paused);
  const phase = paused ? 3 : cycle;
  return (
    <section className="section premiere-section" id="premiere" ref={ref}>
      <div>
        <span className="eyebrow">AN ANIMATED TIMELINE EXAMPLE</span>
        <h2>
          A story in sequence.
          <br />
          <span className="section-accent">In a visual timeline.</span>
        </h2>
        <p>
          This animated panel is a visual placeholder. Adapt it to show your own process, product, or story.
        </p>
      </div>
      <div className="premiere-demo">
        <div className="sync-demo" data-phase={phase}>
          <header>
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
            <span>Sample project / timeline</span>
            <span className="sync-state">
              {
                [
                  "Loading review notes",
                  "Importing marker 1 of 3",
                  "Importing marker 2 of 3",
                  "3 markers synchronized",
                ][phase]
              }
            </span>
          </header>
          <div className="sync-notes">
            <div
              className={
                "sync-note" +
                (Math.max(0, phase - 1) === 0 ? " sync-active" : "") +
                (phase > 0 ? " sync-done" : "")
              }
              data-note="0"
            >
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
              <span>
                <b>00:02.000</b>Hold the opening wide.
              </span>
              <small>{phase > 0 ? "Marker synced" : "Review note"}</small>
            </div>
            <div
              className={
                "sync-note" +
                (Math.max(0, phase - 1) === 1 ? " sync-active" : "") +
                (phase > 1 ? " sync-done" : "")
              }
              data-note="1"
            >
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
              <span>
                <b>00:04.200</b>Bring the title in here.
              </span>
              <small>{phase > 1 ? "Marker synced" : "Review note"}</small>
            </div>
            <div
              className={
                "sync-note" +
                (Math.max(0, phase - 1) === 2 ? " sync-active" : "") +
                (phase > 2 ? " sync-done" : "")
              }
              data-note="2"
            >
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
              <span>
                <b>00:06.100</b>Keep the closing frame.
              </span>
              <small>{phase > 2 ? "Marker synced" : "Review note"}</small>
            </div>
          </div>
          <div className="sync-connection">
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
              <path d="M4 12a12 12 0 0 1 21-4l3 4M28 20A12 12 0 0 1 7 24l-3-4"></path>
              <path className="icon-detail" d="M28 5v7h-7M4 27v-7h7"></path>
            </svg>
            <span>Timecoded comments → timeline markers</span>
          </div>
          <div className="edit-timeline">
            <div className="timeline-ruler">
              <span>00:00</span>
              <span>00:02</span>
              <span>00:04</span>
              <span>00:06</span>
            </div>
            <div className="timeline-clips">
              <span>Opening shot</span>
              <span>Title</span>
              <span>Closing</span>
            </div>
            <div className="timeline-wave">
              <i style={{ height: "7px" } as CSSProperties}></i>
              <i style={{ height: "20px" } as CSSProperties}></i>
              <i style={{ height: "10px" } as CSSProperties}></i>
              <i style={{ height: "23px" } as CSSProperties}></i>
              <i style={{ height: "13px" } as CSSProperties}></i>
              <i style={{ height: "26px" } as CSSProperties}></i>
              <i style={{ height: "16px" } as CSSProperties}></i>
              <i style={{ height: "29px" } as CSSProperties}></i>
              <i style={{ height: "19px" } as CSSProperties}></i>
              <i style={{ height: "9px" } as CSSProperties}></i>
              <i style={{ height: "22px" } as CSSProperties}></i>
              <i style={{ height: "12px" } as CSSProperties}></i>
              <i style={{ height: "25px" } as CSSProperties}></i>
              <i style={{ height: "15px" } as CSSProperties}></i>
              <i style={{ height: "28px" } as CSSProperties}></i>
              <i style={{ height: "18px" } as CSSProperties}></i>
              <i style={{ height: "8px" } as CSSProperties}></i>
              <i style={{ height: "21px" } as CSSProperties}></i>
              <i style={{ height: "11px" } as CSSProperties}></i>
              <i style={{ height: "24px" } as CSSProperties}></i>
              <i style={{ height: "14px" } as CSSProperties}></i>
              <i style={{ height: "27px" } as CSSProperties}></i>
              <i style={{ height: "17px" } as CSSProperties}></i>
              <i style={{ height: "7px" } as CSSProperties}></i>
              <i style={{ height: "20px" } as CSSProperties}></i>
              <i style={{ height: "10px" } as CSSProperties}></i>
              <i style={{ height: "23px" } as CSSProperties}></i>
              <i style={{ height: "13px" } as CSSProperties}></i>
              <i style={{ height: "26px" } as CSSProperties}></i>
              <i style={{ height: "16px" } as CSSProperties}></i>
              <i style={{ height: "29px" } as CSSProperties}></i>
              <i style={{ height: "19px" } as CSSProperties}></i>
              <i style={{ height: "9px" } as CSSProperties}></i>
              <i style={{ height: "22px" } as CSSProperties}></i>
              <i style={{ height: "12px" } as CSSProperties}></i>
              <i style={{ height: "25px" } as CSSProperties}></i>
              <i style={{ height: "15px" } as CSSProperties}></i>
              <i style={{ height: "28px" } as CSSProperties}></i>
              <i style={{ height: "18px" } as CSSProperties}></i>
              <i style={{ height: "8px" } as CSSProperties}></i>
              <i style={{ height: "21px" } as CSSProperties}></i>
              <i style={{ height: "11px" } as CSSProperties}></i>
              <i style={{ height: "24px" } as CSSProperties}></i>
              <i style={{ height: "14px" } as CSSProperties}></i>
              <i style={{ height: "27px" } as CSSProperties}></i>
              <i style={{ height: "17px" } as CSSProperties}></i>
              <i style={{ height: "7px" } as CSSProperties}></i>
              <i style={{ height: "20px" } as CSSProperties}></i>
              <i style={{ height: "10px" } as CSSProperties}></i>
              <i style={{ height: "23px" } as CSSProperties}></i>
              <i style={{ height: "13px" } as CSSProperties}></i>
              <i style={{ height: "26px" } as CSSProperties}></i>
              <i style={{ height: "16px" } as CSSProperties}></i>
              <i style={{ height: "29px" } as CSSProperties}></i>
              <i style={{ height: "19px" } as CSSProperties}></i>
              <i style={{ height: "9px" } as CSSProperties}></i>
              <i style={{ height: "22px" } as CSSProperties}></i>
              <i style={{ height: "12px" } as CSSProperties}></i>
              <i style={{ height: "25px" } as CSSProperties}></i>
              <i style={{ height: "15px" } as CSSProperties}></i>
              <i style={{ height: "28px" } as CSSProperties}></i>
              <i style={{ height: "18px" } as CSSProperties}></i>
              <i style={{ height: "8px" } as CSSProperties}></i>
              <i style={{ height: "21px" } as CSSProperties}></i>
              <i style={{ height: "11px" } as CSSProperties}></i>
            </div>
            <div
              className="sync-playhead"
              style={{ left: `${[8, 28, 56, 82][phase]}%` }}
            ></div>
            <div
              className={
                "timeline-marker marker-0" + (phase > 0 ? " synced" : "")
              }
            >
              <span>1</span>
            </div>
            <div
              className={
                "timeline-marker marker-1" + (phase > 1 ? " synced" : "")
              }
            >
              <span>2</span>
            </div>
            <div
              className={
                "timeline-marker marker-2" + (phase > 2 ? " synced" : "")
              }
            >
              <span>3</span>
            </div>
          </div>
          <p>Animated workflow illustration · proposed interface styling</p>
        </div>
      </div>
    </section>
  );
}
