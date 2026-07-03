import { useState, useRef, useEffect, useCallback } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const hr = Math.floor(totalSec / 3600);
  const min = Math.floor((totalSec % 3600) / 60);
  const sec = totalSec % 60;
  const cs = Math.floor((ms % 1000) / 10);
  return { hr, min, sec, cs };
}

/* ── Button config ── */
const btnCfg = {
  start: {
    dark: "border-green-500/40 text-green-400 hover:bg-green-500/15 hover:shadow-[0_0_20px_rgba(34,197,94,0.25)]",
    light:
      "border-green-600/35 text-green-700 hover:bg-green-600/10 hover:shadow-[0_0_20px_rgba(22,163,74,0.15)]",
  },
  stop: {
    dark: "border-red-500/40 text-red-400 hover:bg-red-500/15 hover:shadow-[0_0_20px_rgba(239,68,68,0.25)]",
    light:
      "border-red-600/35 text-red-600 hover:bg-red-600/10 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]",
  },
  lap: {
    dark: "border-purple-500/40 text-purple-400 hover:bg-purple-500/15 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
    light:
      "border-purple-700/35 text-purple-700 hover:bg-purple-700/10 hover:shadow-[0_0_20px_rgba(126,34,206,0.15)]",
  },
  reset: {
    dark: "border-slate-400/25 text-slate-400 hover:bg-slate-400/10",
    light: "border-slate-400/20 text-slate-500 hover:bg-slate-400/10",
  },
};

function ActionButton({ label, icon, styleKey, mode, onClick, disabled }) {
  const s = btnCfg[styleKey][mode];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "flex flex-col items-center gap-1.5 px-5 py-3.5 rounded-2xl border",
        "font-medium text-[13px] tracking-wider uppercase",
        "transition-all duration-200 backdrop-btn min-w-[70px]",
        "hover:-translate-y-0.5 active:scale-95",
        "disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:translate-y-0",
        s,
      ].join(" ")}
    >
      <span className="text-[22px]">{icon}</span>
      <span className="text-[11px]">{label}</span>
    </button>
  );
}

function Digit({ value, label, dark }) {
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (value !== prev) {
      setFlip(true);
      const id = setTimeout(() => {
        setPrev(value);
        setFlip(false);
      }, 120);
      return () => clearTimeout(id);
    }
  }, [value, prev]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={[
          "relative flex items-center justify-center rounded-xl",
          "w-[clamp(52px,12vw,90px)] h-[clamp(64px,14vw,110px)]",
          dark ? "digit-dark" : "digit-light",
          "transition-transform duration-[120ms] ease-in-out select-none",
        ].join(" ")}
        style={{
          transform: flip
            ? "rotateX(-15deg) scale(0.96)"
            : "rotateX(0deg) scale(1)",
          perspective: "400px",
          fontSize: "clamp(28px, 7vw, 52px)",
          fontWeight: 700,
          fontFamily: "'SF Mono', 'Fira Code', Consolas, monospace",
          color: dark ? "#e2e8f0" : "#1a2040",
          letterSpacing: "-0.02em",
        }}
      >
        {pad(value)}
      </div>
      <span
        className={[
          "text-[11px] tracking-widest uppercase",
          dark ? "text-slate-400/60" : "text-indigo-900/50",
        ].join(" ")}
      >
        {label}
      </span>
    </div>
  );
}

function Colon({ dark, running }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!running) {
      setVisible(true);
      return;
    }
    const id = setInterval(() => setVisible((v) => !v), 500);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div
      className={[
        "self-center w-4 text-center mb-[22px] font-bold transition-opacity duration-150 select-none",
        dark ? "text-blue-400" : "text-blue-600",
      ].join(" ")}
      style={{
        fontSize: "clamp(28px, 7vw, 52px)",
        opacity: visible ? 1 : 0.2,
      }}
    >
      :
    </div>
  );
}

function Footer({ dark }) {
  return (
    <footer
      className={[
        "w-full px-7 pt-[18px] pb-5 flex flex-col items-center gap-1.5 transition-all duration-300",
        dark ? "footer-dark" : "footer-light",
      ].join(" ")}
    >
      {/* Made with ♥ by */}
      <div
        className={[
          "flex items-center gap-1.5 text-[13px] tracking-wide font-sans",
          dark ? "text-slate-400/55" : "text-indigo-900/50",
        ].join(" ")}
      >
        <span>Made by</span>

        <span
          className={[
            "font-semibold tracking-tight",
            dark ? "text-blue-400" : "text-blue-600",
          ].join(" ")}
        >
          Shariq Ahmed
        </span>
      </div>
      *
      <div className="flex items-center gap-1">
        <span
          className={[
            "w-[3px] h-[3px] rounded-full opacity-40",
            dark ? "bg-blue-400" : "bg-blue-500",
          ].join(" ")}
        />
        <span
          className={[
            "w-[5px] h-[5px] rounded-full",
            dark ? "bg-blue-400/60" : "bg-blue-500/40",
          ].join(" ")}
        />
        <span
          className={[
            "w-[3px] h-[3px] rounded-full opacity-40",
            dark ? "bg-blue-400" : "bg-blue-500",
          ].join(" ")}
        />
      </div>
      <div
        className={[
          "flex items-center text-[12px] tracking-widest font-sans",
          dark ? "text-slate-500/35" : "text-indigo-900/35",
        ].join(" ")}
      >
        <span
          className={[
            "text-[13px] mr-1",
            dark ? "text-blue-400" : "text-blue-600",
          ].join(" ")}
        >
          ©
        </span>
        <span>2026</span>
        <span
          className={[
            "mx-1.5 text-base leading-none",
            dark ? "text-blue-400/60" : "text-blue-500/40",
          ].join(" ")}
        >
          ·
        </span>
        <span
          className={[
            "font-medium",
            dark ? "text-slate-400/55" : "text-indigo-900/50",
          ].join(" ")}
        >
          All Rights Reserved
        </span>
      </div>
    </footer>
  );
}

export default function Stopwatch() {
  const [dark, setDark] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const startRef = useRef(null);
  const baseRef = useRef(0);
  const rafRef = useRef(null);

  const { hr, min, sec, cs } = formatTime(elapsed);

  const tick = useCallback(() => {
    setElapsed(baseRef.current + (Date.now() - startRef.current));
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const start = () => {
    if (running) return;
    startRef.current = Date.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (!running) return;
    cancelAnimationFrame(rafRef.current);
    baseRef.current += Date.now() - startRef.current;
    setRunning(false);
  };
  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setElapsed(0);
    baseRef.current = 0;
    setLaps([]);
  };
  const lap = () => {
    if (!running) return;
    setLaps((prev) => [
      { id: Date.now(), time: elapsed, n: prev.length + 1 },
      ...prev,
    ]);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const progress = ((elapsed % 60000) / 60000) * 100;
  const circumference = 2 * Math.PI * 110;

  const accentColor = dark ? "#4a90d9" : "#2563eb";
  const ringColor = dark ? "rgba(99,179,237,0.15)" : "rgba(37,99,235,0.12)";

  return (
    <div
      className={[
        "min-h-screen flex items-center justify-center px-4 py-6 box-border transition-all duration-300",
        dark ? "bg-dark-radial" : "bg-light-radial",
      ].join(" ")}
    >
      <div
        className={[
          "w-full max-w-[520px] rounded-[28px] overflow-hidden backdrop-card transition-all duration-300",
          dark ? "card-dark" : "card-light",
        ].join(" ")}
      >
        {/* ── Header ── */}
        <div className="flex justify-between items-start px-7 pt-7">
          <div>
            <h1
              className={[
                "text-[clamp(18px,4vw,24px)] font-semibold tracking-tight",
                dark ? "text-slate-300" : "text-indigo-950",
              ].join(" ")}
            >
              Stopwatch
            </h1>
            <p
              className={[
                "mt-1 text-[13px]",
                dark ? "text-slate-400/45" : "text-indigo-900/45",
              ].join(" ")}
            >
              {running ? "Running…" : elapsed > 0 ? "Paused" : "Ready to start"}
            </p>
          </div>

          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark/light mode"
            className={[
              "w-10 h-10 rounded-xl flex items-center justify-center text-lg",
              "transition-all duration-200",
              dark
                ? "toggle-dark text-slate-200"
                : "toggle-light text-indigo-950",
            ].join(" ")}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="flex justify-center px-7 pt-7 pb-5">
          <div className="relative w-[260px] h-[260px]">
            <svg width="260" height="260" className="absolute top-0 left-0">
              <circle
                cx="130"
                cy="130"
                r="110"
                fill="none"
                stroke={ringColor}
                strokeWidth="2"
              />
              <circle
                cx="130"
                cy="130"
                r="110"
                fill="none"
                stroke={accentColor}
                strokeWidth="3"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress / 100)}
                strokeLinecap="round"
                transform="rotate(-90 130 130)"
                className={dark ? "ring-glow-dark" : "ring-glow-light"}
                style={{
                  transition: running
                    ? "stroke-dashoffset 0.1s linear"
                    : "stroke-dashoffset 0.4s ease",
                }}
              />
            </svg>

            <div className="absolute inset-5 flex flex-col items-center justify-center gap-1">
              <div className="flex items-end gap-0.5">
                {hr > 0 && (
                  <>
                    <Digit value={hr} label="hrs" dark={dark} />
                    <Colon dark={dark} running={running} />
                  </>
                )}
                <Digit value={min} label="min" dark={dark} />
                <Colon dark={dark} running={running} />
                <Digit value={sec} label="sec" dark={dark} />
                <Colon dark={dark} running={running} />
                <Digit value={cs} label="cs" dark={dark} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center flex-wrap gap-3 sm:gap-4 px-5 pb-6">
          {!running ? (
            <ActionButton
              label="Start"
              icon="▶"
              styleKey="start"
              mode={dark ? "dark" : "light"}
              onClick={start}
            />
          ) : (
            <ActionButton
              label="Pause"
              icon="⏸"
              styleKey="stop"
              mode={dark ? "dark" : "light"}
              onClick={stop}
            />
          )}
          <ActionButton
            label="Lap"
            icon="⏱"
            styleKey="lap"
            mode={dark ? "dark" : "light"}
            onClick={lap}
            disabled={!running}
          />
          <ActionButton
            label="Reset"
            icon="↺"
            styleKey="reset"
            mode={dark ? "dark" : "light"}
            onClick={reset}
            disabled={running}
          />
        </div>

        {laps.length > 0 && (
          <div
            className={[
              "max-h-[220px] overflow-y-auto px-5 pt-4 pb-5",
              dark
                ? "border-t border-white/[0.08]"
                : "border-t border-white/90",
            ].join(" ")}
          >
            <p
              className={[
                "mb-3 text-[12px] tracking-[0.1em] uppercase",
                dark ? "text-slate-400/45" : "text-indigo-900/45",
              ].join(" ")}
            >
              Laps — {laps.length}
            </p>

            {laps.map((l, i) => {
              const prev = laps[i + 1];
              const split = prev ? l.time - prev.time : l.time;
              const { hr: lh, min: lm, sec: ls, cs: lc } = formatTime(l.time);
              const { hr: sh, min: sm, sec: ss, cs: sc } = formatTime(split);
              const isBest =
                split ===
                Math.min(
                  ...laps.map((x, j) =>
                    laps[j + 1] ? x.time - laps[j + 1].time : x.time,
                  ),
                );
              const isWorst =
                laps.length > 1 &&
                split ===
                  Math.max(
                    ...laps.map((x, j) =>
                      laps[j + 1] ? x.time - laps[j + 1].time : x.time,
                    ),
                  );

              return (
                <div
                  key={l.id}
                  className={[
                    "flex justify-between items-center px-3 py-2 rounded-[10px] mb-1",
                    dark ? "lap-row-dark" : "lap-row-light",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "text-[13px] min-w-[50px]",
                      dark ? "text-slate-400/60" : "text-indigo-900/50",
                    ].join(" ")}
                  >
                    {isBest && laps.length > 1
                      ? "🏆"
                      : isWorst
                        ? "🐢"
                        : `#${l.n}`}
                  </span>
                  <span
                    className={[
                      "text-[13px] font-mono",
                      dark ? "text-slate-200" : "text-indigo-950",
                    ].join(" ")}
                  >
                    {lh > 0 ? `${pad(lh)}:` : ""}
                    {pad(lm)}:{pad(ls)}.{pad(lc)}
                  </span>
                  <span
                    className={[
                      "text-[12px] font-mono",
                      isBest && laps.length > 1
                        ? "text-green-400"
                        : isWorst
                          ? "text-red-400"
                          : dark
                            ? "text-slate-400/45"
                            : "text-indigo-900/45",
                    ].join(" ")}
                  >
                    +{sh > 0 ? `${pad(sh)}:` : ""}
                    {pad(sm)}:{pad(ss)}.{pad(sc)}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Footer ── */}
        <Footer dark={dark} />
      </div>
    </div>
  );
}
