"use client";
import type { CSSProperties } from "react";
import { useDemoCycle } from "./use-demo-cycle";
const scenarios = [
  {
    label: "New revision uploaded",
    versions: [6, 4, 3],
    approved: 9,
    changes: 3,
    rate: "75%",
    work: [4, 2],
    summary: [128, 14, 11, 9],
    days: [9, 12],
    months: [16, 24, 23, 34, 31, 51, 36, 57, 42, 44, 67, 49],
    totals: [22, 9],
  },
  {
    label: "Review decisions recorded",
    versions: [6, 5, 4],
    approved: 11,
    changes: 3,
    rate: "79%",
    work: [3, 3],
    summary: [130, 16, 11, 9],
    days: [9, 13],
    months: [16, 24, 23, 34, 31, 51, 36, 57, 42, 44, 67, 59],
    totals: [23, 10],
  },
  {
    label: "Delivery report updated",
    versions: [7, 5, 4],
    approved: 12,
    changes: 4,
    rate: "75%",
    work: [2, 4],
    summary: [131, 17, 11, 9],
    days: [10, 13],
    months: [16, 24, 23, 34, 31, 51, 36, 57, 42, 44, 67, 72],
    totals: [24, 11],
  },
];
export function ReportsDemo({ paused }: { paused: boolean }) {
  const { ref, phase, next } = useDemoCycle(3, 3500, paused);
  const scenario = scenarios[phase];
  return (
    <section
      aria-labelledby="insights-title"
      className="section insights reports-visible"
      id="insights"
      ref={ref}
      data-example={phase}
    >
      <div className="insights-intro">
        <span className="eyebrow">ANIMATED SAMPLE DATA</span>
        <h2 id="insights-title">
          Explore the layout
          <br />
          <span className="section-accent">and motion.</span>
        </h2>
        <p>
          Fictional example data demonstrates animated report cards. Replace the labels and numbers before publishing.
        </p>
        <div className="report-playback">
          <span className="demo-indicator"></span>
          <span className="report-cycle-label">{`Example 0${phase + 1} / ${scenario.label}`}</span>
          <button className="report-next" type="button" onClick={next}>
            Next example{" "}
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
              <path d="M4 16h23M20 8l8 8-8 8"></path>
              <path className="icon-detail" d="M4 11v10"></path>
            </svg>
          </button>
        </div>
      </div>
      <div className="report-grid">
        <article className="report-card">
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
              <path d="M3 8h18l4 4v15H3zM7 4h18l4 4v15"></path>
              <path className="icon-detail" d="m10 14 7 4-7 4z"></path>
            </svg>{" "}
            Example / Sample project
          </header>
          <div className="report-content">
            <h3>Versions per editor</h3>
            <div className="report-bar">
              <span>Contributor 01</span>
              <div className="bar">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.versions[0] / 8) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.versions[0]}</b>
            </div>
            <div className="report-bar">
              <span>Contributor 02</span>
              <div className="bar">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.versions[1] / 8) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.versions[1]}</b>
            </div>
            <div className="report-bar">
              <span>Editor 03</span>
              <div className="bar">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.versions[2] / 8) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.versions[2]}</b>
            </div>
            <div className="report-stats">
              <div>
                <small>Approved</small>
                <strong className="success-ink">{scenario.approved}</strong>
              </div>
              <div>
                <small>Changes</small>
                <strong className="warning-ink">{scenario.changes}</strong>
              </div>
              <div>
                <small>Approval rate</small>
                <strong>{scenario.rate}</strong>
              </div>
            </div>
            <h3>Recurring change reasons</h3>
            <div className="tag-row">
              <span className={phase === 0 ? "selected" : ""}>Audio</span>
              <span className={phase === 1 ? "selected" : ""}>Graphics</span>
              <span className={phase === 2 ? "selected" : ""}>Colour</span>
            </div>
          </div>
          <p className="report-disclaimer">
            Animated example · fictional production data
          </p>
        </article>
        <article className="report-card">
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
              <path d="M3 5h7v7H3zM3 20h7v7H3zM16 8h13M16 23h13"></path>
              <path
                className="icon-detail"
                d="M17 5v6m5-6v6m5-6v6M17 20v6m5-6v6"
              ></path>
            </svg>{" "}
            Organization / Production flow
          </header>
          <div className="report-content">
            <h3 className="warning-ink">Waiting on a decision</h3>
            <div
              className={
                "waiting-row " + (phase % 2 === 0 ? " decision-active" : "")
              }
            >
              <span>◷   Sample teaser · v2</span>
              <b>{scenario.days[0]} days</b>
            </div>
            <div
              className={
                "waiting-row overdue" +
                (phase % 2 === 1 ? " decision-active" : "")
              }
            >
              <span>◷   Studio reel · v1</span>
              <b>{scenario.days[1]} days</b>
            </div>
            <h3>Active workload</h3>
            <div className="report-bar">
              <span>Contributor 01</span>
              <div className="bar blue">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.work[0] / 6) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.work[0]}</b>
            </div>
            <div className="report-bar">
              <span>Contributor 02</span>
              <div className="bar blue">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.work[1] / 6) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.work[1]}</b>
            </div>
            <h3>Organization summary</h3>
            <div className="report-stats four">
              <div>
                <small>Approved</small>
                <strong>{scenario.summary[0]}</strong>
              </div>
              <div>
                <small>This month</small>
                <strong>{scenario.summary[1]}</strong>
              </div>
              <div>
                <small>Last month</small>
                <strong>{scenario.summary[2]}</strong>
              </div>
              <div>
                <small>Projects</small>
                <strong>{scenario.summary[3]}</strong>
              </div>
            </div>
          </div>
          <p className="report-disclaimer">
            Animated example · fictional production data
          </p>
        </article>
        <article className="report-card">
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
              <path d="M3 18h8l2 4h6l2-4h8v10H3z"></path>
              <path className="icon-detail" d="M16 3v14m-5-5 5 5 5-5"></path>
            </svg>{" "}
            Example summary
          </header>
          <div className="report-content">
            <h3>Approved work by month</h3>
            <div
              aria-label="Illustrative approved work by month, January to December"
              className="delivery-chart"
              role="img"
            >
              <div className={[7, 10, 11][phase] === 0 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[0]}px` } as CSSProperties
                  }
                ></i>
                <small>J</small>
              </div>
              <div className={[7, 10, 11][phase] === 1 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[1]}px` } as CSSProperties
                  }
                ></i>
                <small>F</small>
              </div>
              <div className={[7, 10, 11][phase] === 2 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[2]}px` } as CSSProperties
                  }
                ></i>
                <small>M</small>
              </div>
              <div className={[7, 10, 11][phase] === 3 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[3]}px` } as CSSProperties
                  }
                ></i>
                <small>A</small>
              </div>
              <div className={[7, 10, 11][phase] === 4 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[4]}px` } as CSSProperties
                  }
                ></i>
                <small>M</small>
              </div>
              <div className={[7, 10, 11][phase] === 5 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[5]}px` } as CSSProperties
                  }
                ></i>
                <small>J</small>
              </div>
              <div className={[7, 10, 11][phase] === 6 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[6]}px` } as CSSProperties
                  }
                ></i>
                <small>J</small>
              </div>
              <div className={[7, 10, 11][phase] === 7 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[7]}px` } as CSSProperties
                  }
                ></i>
                <small>A</small>
              </div>
              <div className={[7, 10, 11][phase] === 8 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[8]}px` } as CSSProperties
                  }
                ></i>
                <small>S</small>
              </div>
              <div className={[7, 10, 11][phase] === 9 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[9]}px` } as CSSProperties
                  }
                ></i>
                <small>O</small>
              </div>
              <div className={[7, 10, 11][phase] === 10 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[10]}px` } as CSSProperties
                  }
                ></i>
                <small>N</small>
              </div>
              <div className={[7, 10, 11][phase] === 11 ? "month-active" : ""}>
                <i
                  style={
                    { "--height": `${scenario.months[11]}px` } as CSSProperties
                  }
                ></i>
                <small>D</small>
              </div>
            </div>
            <h3>Recently approved work</h3>
            <table className="delivery-table">
              <thead>
                <tr>
                  <th>Deliverable</th>
                  <th>Ver</th>
                  <th>Format</th>
                </tr>
              </thead>
              <tbody>
                <tr className={phase === 0 ? "delivery-new" : ""}>
                  <td>
                    {phase === 2 ? "Sample / Final cut" : "Sample / Opening cut"}
                  </td>
                  <td>{phase === 2 ? "v5" : "v4"}</td>
                  <td>MOV</td>
                </tr>
                <tr className={phase === 1 ? "delivery-new" : ""}>
                  <td>Studio / 30s spot</td>
                  <td>v2</td>
                  <td>MP4</td>
                </tr>
                <tr className={phase === 2 ? "delivery-new" : ""}>
                  <td>House / Teaser</td>
                  <td>v1</td>
                  <td>MP4</td>
                </tr>
              </tbody>
            </table>
            <h3>Approved by project</h3>
            <div className="report-bar">
              <span>Sample project</span>
              <div className="bar green">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.totals[0] / 28) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.totals[0]}</b>
            </div>
            <div className="report-bar">
              <span>House</span>
              <div className="bar green">
                <i
                  style={
                    {
                      "--amount": `${Math.min(95, (scenario.totals[1] / 28) * 100)}%`,
                    } as CSSProperties
                  }
                ></i>
              </div>
              <b>{scenario.totals[1]}</b>
            </div>
          </div>
          <p className="report-disclaimer">
            Animated example · fictional production data
          </p>
        </article>
      </div>
      <div className="scope-notes">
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
            <path d="M4 4v24h25M9 21v-5m7 5V9m7 12v-9"></path>
            <path className="icon-detail" d="m7 10 7-6 6 3 8-5"></path>
          </svg>
          Admins &amp; producers / Organization views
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
            <path d="M3 7h26M3 14h11v7H3zM18 14h11v7H18zM3 27h26"></path>
            <path className="icon-detail" d="m13 3 3 4 3-4zM16 7v22"></path>
          </svg>
          Editors / Their project views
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
            <path d="m16 3 11 4v9c0 6-5 10-11 13C10 26 5 22 5 16V7z"></path>
            <path
              className="icon-detail"
              d="M12 15v-3a4 4 0 0 1 8 0v3m-9 0h10v7H11z"
            ></path>
          </svg>
          Illustrative sample data only
        </span>
      </div>
    </section>
  );
}
