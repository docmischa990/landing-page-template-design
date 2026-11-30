"use client";
import { useState } from "react";
export function Workflow() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div
      aria-label="Explore editable page sections"
      className="workflow-explorer"
      id="workflow"
    >
      <div className="workflow-items">
        <button
          aria-controls="workflow-panel-0"
          aria-expanded={open === 0}
          className="workflow-item tone-0"
          id="workflow-button-0"
          onClick={() => setOpen(open === 0 ? null : 0)}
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
            <path d="M3 11V7h10l3 4h13v15H3z"></path>
            <path className="icon-detail" d="M9 16h5v5H9zM18 16h5v5h-5z"></path>
          </svg>
          <span className="workflow-index">01</span>
          <span className="workflow-name">
            Intro
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
        <button
          aria-controls="workflow-panel-1"
          aria-expanded={open === 1}
          className="workflow-item tone-1"
          id="workflow-button-1"
          onClick={() => setOpen(open === 1 ? null : 1)}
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
            <path d="M3 8h18l4 4v15H3zM7 4h18l4 4v15"></path>
            <path className="icon-detail" d="m10 14 7 4-7 4z"></path>
          </svg>
          <span className="workflow-index">02</span>
          <span className="workflow-name">
            Visuals
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
        <button
          aria-controls="workflow-panel-2"
          aria-expanded={open === 2}
          className="workflow-item tone-2"
          id="workflow-button-2"
          onClick={() => setOpen(open === 2 ? null : 2)}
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
          <span className="workflow-index">03</span>
          <span className="workflow-name">
            Features
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
        <button
          aria-controls="workflow-panel-3"
          aria-expanded={open === 3}
          className="workflow-item tone-3"
          id="workflow-button-3"
          onClick={() => setOpen(open === 3 ? null : 3)}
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
            <path d="M4 12a12 12 0 0 1 21-4l3 4M28 20A12 12 0 0 1 7 24l-3-4"></path>
            <path className="icon-detail" d="M28 5v7h-7M4 27v-7h7"></path>
          </svg>
          <span className="workflow-index">04</span>
          <span className="workflow-name">
            Process
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
        <button
          aria-controls="workflow-panel-4"
          aria-expanded={open === 4}
          className="workflow-item tone-4"
          id="workflow-button-4"
          onClick={() => setOpen(open === 4 ? null : 4)}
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
            <path d="M5 3h15l6 6v20H5zM20 3v7h6"></path>
            <path className="icon-detail" d="m10 19 4 4 8-9"></path>
          </svg>
          <span className="workflow-index">05</span>
          <span className="workflow-name">
            Details
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
        <button
          aria-controls="workflow-panel-5"
          aria-expanded={open === 5}
          className="workflow-item tone-5"
          id="workflow-button-5"
          onClick={() => setOpen(open === 5 ? null : 5)}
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
            <path d="M3 18h8l2 4h6l2-4h8v10H3z"></path>
            <path className="icon-detail" d="M16 3v14m-5-5 5 5 5-5"></path>
          </svg>
          <span className="workflow-index">06</span>
          <span className="workflow-name">
            Next step
            <span aria-hidden="true" className="workflow-plus">
              +
            </span>
          </span>
        </button>
      </div>
      <section
        aria-labelledby="workflow-button-0"
        className="workflow-panel tone-0"
        hidden={open !== 0}
        id="workflow-panel-0"
      >
        <div>
          <span className="eyebrow">01 / INTRO</span>
          <h3>Introduce your idea.</h3>
        </div>
        <div>
          <p>
            Use this section to set the scene and tell visitors what the page is about.
          </p>
          <ul>
            <li>Add a short section heading</li>
            <li>Replace sample text with your copy</li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="workflow-button-1"
        className="workflow-panel tone-1"
        hidden={open !== 1}
        id="workflow-panel-1"
      >
        <div>
          <span className="eyebrow">02 / VISUALS</span>
          <h3>Choose a visual direction.</h3>
        </div>
        <div>
          <p>
            Use a prominent image or short video that supports your message.
          </p>
          <ul>
            <li>Choose licensed media you can publish</li>
            <li>Update image and video paths</li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="workflow-button-2"
        className="workflow-panel tone-2"
        hidden={open !== 2}
        id="workflow-panel-2"
      >
        <div>
          <span className="eyebrow">03 / FEATURES</span>
          <h3>Explain the key features.</h3>
        </div>
        <div>
          <p>
            Summarize the most useful parts of your offer in clear, compact language.
          </p>
          <ul>
            <li>Highlight the benefits that matter</li>
            <li>Use links that lead to your own pages</li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="workflow-button-3"
        className="workflow-panel tone-3"
        hidden={open !== 3}
        id="workflow-panel-3"
      >
        <div>
          <span className="eyebrow">04 / PROCESS</span>
          <h3>Show your process.</h3>
        </div>
        <div>
          <p>
            Describe how your product, service, or project works in a few steps.
          </p>
          <ul>
            <li>Describe your process in simple steps</li>
            <li>Add verified proof or examples</li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="workflow-button-4"
        className="workflow-panel tone-4"
        hidden={open !== 4}
        id="workflow-panel-4"
      >
        <div>
          <span className="eyebrow">05 / DETAILS</span>
          <h3>Add supporting details.</h3>
        </div>
        <div>
          <p>
            Use this space for proof points, outcomes, or other details you can verify.
          </p>
          <ul>
            <li>Add only claims you can substantiate</li>
            <li>Replace these sample details</li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="workflow-button-5"
        className="workflow-panel tone-5"
        hidden={open !== 5}
        id="workflow-panel-5"
      >
        <div>
          <span className="eyebrow">06 / NEXT STEP</span>
          <h3>Invite the next step.</h3>
        </div>
        <div>
          <p>
            Finish with one clear call to action connected to your own destination.
          </p>
          <ul>
            <li>Link to your preferred next step</li>
            <li>Check every destination before publishing</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
