"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type FormEvent,
} from "react";

function formatTime(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
}

export function ReviewPlayer({ paused }: { paused: boolean }) {
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingSeek = useRef<number | null>(null);
  const previousPaused = useRef(paused);
  const previousReducedMotion = useRef(false);
  const tabId = useId();
  const [shouldLoad, setShouldLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [playbackIntent, setPlaybackIntent] = useState<
    "auto" | "play" | "pause"
  >("auto");
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(7);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [comment, setComment] = useState("");
  const [commentStatus, setCommentStatus] = useState("");
  const [mediaStatus, setMediaStatus] = useState("");

  useEffect(() => {
    const player = playerRef.current;
    const video = videoRef.current;
    if (!player || !video) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(media.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncPreference();
    syncVisibility();
    media.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);

    let loadObserver: IntersectionObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      loadObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad(true);
            loadObserver?.disconnect();
          }
        },
        { rootMargin: "300px" },
      );
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          setVisible(
            entries.some(
              (entry) =>
                entry.isIntersecting && entry.intersectionRatio >= 0.08,
            ),
          );
        },
        { threshold: [0, 0.08] },
      );
      loadObserver.observe(player);
      visibilityObserver.observe(video);
    } else {
      setShouldLoad(true);
      setVisible(true);
    }

    return () => {
      loadObserver?.disconnect();
      visibilityObserver?.disconnect();
      media.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
      video.pause();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motionJustPaused =
      (paused && !previousPaused.current) ||
      (reducedMotion && !previousReducedMotion.current);
    previousPaused.current = paused;
    previousReducedMotion.current = reducedMotion;
    // A deliberate Play click can start this film while ambient motion is paused.
    // Leaving the viewport or newly pausing page motion cancels that one-off intent.
    if (motionJustPaused || !visible || !pageVisible) {
      video.pause();
      if (playbackIntent === "play") setPlaybackIntent("auto");
      return;
    }
    const wantsPlayback =
      playbackIntent === "play" ||
      (playbackIntent === "auto" && !paused && !reducedMotion);
    let cancelled = false;
    if (shouldLoad && wantsPlayback) {
      video.play().catch((error) => {
        if (!cancelled && error?.name !== "AbortError") {
          setMediaStatus("Select Play film to start the sample.");
        }
      });
    } else {
      video.pause();
    }
    return () => {
      cancelled = true;
    };
  }, [pageVisible, paused, playbackIntent, reducedMotion, shouldLoad, visible]);

  function seek(seconds: number) {
    const target = Math.max(0, Math.min(duration, seconds));
    const video = videoRef.current;
    setShouldLoad(true);
    setCurrentTime(target);
    if (video && video.readyState >= 1) {
      video.currentTime = target;
    } else {
      pendingSeek.current = target;
    }
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      setPlaybackIntent("pause");
      video.pause();
    } else {
      setShouldLoad(true);
      setPlaybackIntent("play");
      if (shouldLoad && visible && pageVisible) {
        video.play().catch((error) => {
          if (error?.name !== "AbortError")
            setMediaStatus("The sample film could not play. Try again.");
        });
      }
    }
  }

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % 2;
    else if (event.key === "ArrowLeft") next = (index + 1) % 2;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else return;
    event.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  }

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = comment.trim();
    if (!note) {
      setCommentStatus("Write a sample note first.");
      textareaRef.current?.focus();
      return;
    }
    setCommentStatus(`Added locally: ${note}`);
    setComment("");
  }

  return (
    <div className="player" ref={playerRef}>
      <div className="player-top">
        <strong>Sample project / Opening film</strong>
        <span className="badge selected-version">v03</span>
        <span className="badge">CURRENT</span>
      </div>
      <div className="player-body">
        <div className="frame">
          <video
            ref={videoRef}
            aria-label="Placeholder sample film"
            src={shouldLoad ? "/media/coast.mp4" : undefined}
            poster="/media/coast.jpg"
            loop
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              if (Number.isFinite(video.duration) && video.duration > 0)
                setDuration(video.duration);
              if (pendingSeek.current !== null) {
                video.currentTime = Math.min(
                  pendingSeek.current,
                  video.duration || 7,
                );
                pendingSeek.current = null;
              }
              setCurrentTime(video.currentTime);
            }}
            onTimeUpdate={(event) =>
              setCurrentTime(event.currentTarget.currentTime)
            }
            onPlay={() => {
              setPlaying(true);
              setMediaStatus("");
            }}
            onPause={() => setPlaying(false)}
            onError={() =>
              setMediaStatus(
                "The sample film is unavailable. You can still explore the review demo.",
              )
            }
          />
          <span className="frame-overlay">SAMPLE MEDIA / FILM STUDY</span>
          <div className="transport">
            <input
              aria-label="Sample playhead"
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              min={0}
              max={duration}
              step={0.01}
              type="range"
              value={currentTime}
              onChange={(event) => seek(Number(event.currentTarget.value))}
            />
            <div className="transport-row">
              <button
                type="button"
                className="video-play"
                aria-label={playing ? "Pause film" : "Play film"}
                onClick={togglePlayback}
              >
                {playing ? "Ⅱ" : "▶"}
              </button>
              <output
                className="time"
                aria-label="Current playhead time"
                aria-live="off"
              >
                {formatTime(currentTime)}
              </output>
              <span>/ {formatTime(duration)}</span>
              <span>PLACEHOLDER / SAMPLE FILM</span>
            </div>
          </div>
        </div>
        <aside className="notes" aria-label="Sample review discussion">
          <div className="tabs" role="tablist" aria-label="Review discussion">
            {["Comments", "General Chat"].map((label, index) => (
              <button
                key={label}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${tabId}-tab-${index}`}
                type="button"
                role="tab"
                data-tab={index === 0 ? "comments" : "chat"}
                aria-selected={activeTab === index}
                aria-controls={`${tabId}-panel-${index}`}
                tabIndex={activeTab === index ? 0 : -1}
                onClick={() => setActiveTab(index)}
                onKeyDown={(event) => changeTab(event, index)}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            className="comment"
            id={`${tabId}-panel-0`}
            role="tabpanel"
            aria-labelledby={`${tabId}-tab-0`}
            hidden={activeTab !== 0}
            tabIndex={0}
          >
            <button
              className="seek"
              type="button"
              onClick={() => seek(2)}
              aria-label="Seek to 2 seconds"
            >
              00:02.000 ↗
            </button>
            <p className="comment-text">
              Let this wide shot breathe a little longer.
            </p>
            <small>Contributor / example note</small>
            <div className="reply">A note tied to the moment.</div>
          </div>
          <div
            className="comment"
            id={`${tabId}-panel-1`}
            role="tabpanel"
            aria-labelledby={`${tabId}-tab-1`}
            hidden={activeTab !== 1}
            tabIndex={0}
          >
            <p className="comment-text">
              The revised cut is ready for your review.
            </p>
            <small>Contributor / example note</small>
            <div className="reply">A conversation for the whole cut.</div>
          </div>
          <form className="composer" onSubmit={submitComment}>
            <label>
              <textarea
                ref={textareaRef}
                aria-label="Sample comment"
                aria-describedby={`${tabId}-local-note`}
                placeholder="Leave a sample comment…"
                maxLength={1000}
                value={comment}
                onChange={(event) => setComment(event.currentTarget.value)}
              />
            </label>
            <button type="submit" className="add-comment">
              Add to this demo
            </button>
            <p className="sample-note" id={`${tabId}-local-note`}>
              Local demonstration only. Nothing is sent.
            </p>
            <div className="status-message" role="status" aria-live="polite">
              {commentStatus}
            </div>
            {mediaStatus && (
              <p className="sample-note" role="status">
                {mediaStatus}
              </p>
            )}
          </form>
        </aside>
      </div>
    </div>
  );
}
