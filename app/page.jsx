"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ════════════════════════════════════════════════════════════════
   AiAuksjon — Finacoo-Style with Full Animations & Video
   ════════════════════════════════════════════════════════════════ */

/* ─── COUNTER ─── */
function AC({ end, suffix = "", duration = 2200 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const s = performance.now();
        const n = parseFloat(end);
        const step = (now) => {
          const t = Math.min((now - s) / duration, 1);
          setVal(Math.round((1 - Math.pow(1 - t, 4)) * n));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.3 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ─── SCROLL REVEAL ─── */
function R({ children, delay = 0, y = 36, className = "", style = {} }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect(); }
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      ...style, opacity: v ? 1 : 0,
      transform: v ? "translate3d(0,0,0)" : `translate3d(0,${y}px,0)`,
      transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}s, transform .8s cubic-bezier(.22,1,.36,1) ${delay}s`,
    }}>{children}</div>
  );
}

/* ─── SCROLL BAR ─── */
function SB() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const h = () => { const t = document.documentElement.scrollHeight - window.innerHeight; setP(t > 0 ? window.scrollY / t : 0); };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 200 }}><div style={{ height: "100%", width: `${p*100}%`, background: "linear-gradient(90deg,#2563EB,#60A5FA,#2563EB)", transition: "width .05s linear" }} /></div>;
}

/* ─── PALETTE ─── */
const C = {
  bg: "#F4F5F9", white: "#FFFFFF",
  blue: "#2563EB", blueLight: "#EFF4FF", blueMid: "#DBEAFE", blueDark: "#1D4ED8",
  text: "#1A1D26", textMid: "#4A4F5C", textLight: "#7B8194",
  border: "#E2E5EF", borderLight: "#ECEEF5",
  green: "#10B981", red: "#EF4444", amber: "#F59E0B",
};
const F = {
  head: `'Chakra Petch', sans-serif`,
  body: `'IBM Plex Sans', sans-serif`,
};

/* ─── HEX CORE LOGO ─── */
function Logo({ size = 32 }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <rect width="64" height="64" rx="6" fill={C.text} />
      <polygon points="32,8 52,18 52,38 32,48 12,38 12,18" stroke={C.blue} strokeWidth="2" fill="none" />
      <polygon points="32,16 44,22 44,34 32,40 20,34 20,22" stroke={C.blue} strokeWidth="1.5" fill={C.blue} opacity=".1" />
      <text x="32" y="36" textAnchor="middle" fontFamily="'Chakra Petch',sans-serif" fontSize="20" fontWeight="700" fill="#fff">A</text>
      <line x1="52" y1="28" x2="60" y2="28" stroke={C.blue} strokeWidth="1.5" />
      <line x1="12" y1="28" x2="4" y2="28" stroke={C.blue} strokeWidth="1.5" />
      <line x1="32" y1="48" x2="32" y2="58" stroke={C.blue} strokeWidth="1.5" />
      <circle cx="60" cy="28" r="2" fill="#22D3EE" />
      <circle cx="4" cy="28" r="2" fill="#22D3EE" />
      <circle cx="32" cy="58" r="2" fill="#22D3EE" />
      <rect x="4" y="4" width="10" height="1.5" rx=".75" fill={C.blue} opacity=".3" />
      <rect x="4" y="7" width="6" height="1.5" rx=".75" fill={C.blue} opacity=".2" />
    </svg>
  );
}

/* ─── ANIMATED MICRO ICONS (CSS keyframe animations) ─── */
function AnimIcon({ type }) {
  const size = 80;
  const styles = {
    wrap: { width: size, height: size, position: "relative", margin: "0 auto 16px" },
  };

  if (type === "infra") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <rect x="10" y="46" width="20" height="20" rx="4" stroke={C.blue} strokeWidth="1.5" fill={C.blueLight}>
            <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
          </rect>
          <rect x="50" y="46" width="20" height="20" rx="4" stroke={C.blue} strokeWidth="1.5" fill={C.blueLight}>
            <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
          </rect>
          <rect x="30" y="14" width="20" height="20" rx="4" stroke={C.blue} strokeWidth="1.5" fill={C.blueLight}>
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          </rect>
          <line x1="40" y1="34" x2="40" y2="46" stroke={C.blue} strokeWidth="1.5">
            <animate attributeName="stroke-dasharray" values="0,12;12,0;0,12" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="20" y1="46" x2="33" y2="38" stroke={C.blue} strokeWidth="1" opacity=".4">
            <animate attributeName="stroke-dasharray" values="0,20;20,0" dur="2.5s" repeatCount="indefinite" />
          </line>
          <line x1="60" y1="46" x2="47" y2="38" stroke={C.blue} strokeWidth="1" opacity=".4">
            <animate attributeName="stroke-dasharray" values="0,20;20,0" dur="2.5s" repeatCount="indefinite" begin="0.5s" />
          </line>
          <circle cx="40" cy="24" r="3" fill={C.blue}>
            <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    );
  }

  if (type === "brain") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="36" r="18" stroke={C.blue} strokeWidth="1.5" fill="none" opacity=".2" />
          <circle cx="40" cy="36" r="10" stroke={C.blue} strokeWidth="1.5" fill={C.blueLight}>
            <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" />
          </circle>
          {[0,60,120,180,240,300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 40 + 22 * Math.cos(rad);
            const y = 36 + 22 * Math.sin(rad);
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="4" fill={C.blueLight} stroke={C.blue} strokeWidth="1">
                  <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin={`${i*0.3}s`} />
                </circle>
                <line x1="40" y1="36" x2={x} y2={y} stroke={C.blue} strokeWidth="0.8" opacity=".3">
                  <animate attributeName="opacity" values=".1;.5;.1" dur="2s" repeatCount="indefinite" begin={`${i*0.3}s`} />
                </line>
              </g>
            );
          })}
          <circle cx="40" cy="36" r="3" fill={C.blue}>
            <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    );
  }

  if (type === "chart") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <line x1="15" y1="62" x2="65" y2="62" stroke={C.border} strokeWidth="1" />
          <line x1="15" y1="20" x2="15" y2="62" stroke={C.border} strokeWidth="1" />
          {[{x:22,h:25},{x:32,h:35},{x:42,h:20},{x:52,h:40}].map((b,i) => (
            <rect key={i} x={b.x} y={62-b.h} width="8" height={b.h} rx="2" fill={C.blueLight} stroke={C.blue} strokeWidth="1">
              <animate attributeName="height" values={`0;${b.h};${b.h}`} dur="1.5s" repeatCount="indefinite" begin={`${i*0.2}s`} />
              <animate attributeName="y" values={`62;${62-b.h};${62-b.h}`} dur="1.5s" repeatCount="indefinite" begin={`${i*0.2}s`} />
            </rect>
          ))}
          <polyline points="22,48 32,35 42,50 52,28 62,22" stroke={C.blue} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <animate attributeName="stroke-dasharray" values="0,200;200,0" dur="2s" fill="freeze" />
          </polyline>
          <circle cx="62" cy="22" r="4" fill={C.blue}>
            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    );
  }

  if (type === "shield") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <path d="M40 12L18 24v14c0 14 9 27 22 30 13-3 22-16 22-30V24L40 12z" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5">
            <animate attributeName="opacity" values=".6;1;.6" dur="3s" repeatCount="indefinite" />
          </path>
          <polyline points="30,42 37,49 50,34" stroke={C.blue} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <animate attributeName="stroke-dasharray" values="0,40;40,0;40,0" dur="2.5s" repeatCount="indefinite" />
          </polyline>
          <circle cx="40" cy="24" r="2" fill={C.blue} opacity=".5">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    );
  }

  if (type === "match") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <circle cx="24" cy="34" r="12" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5">
            <animate attributeName="cx" values="24;30;24" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="56" cy="34" r="12" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5">
            <animate attributeName="cx" values="56;50;56" dur="3s" repeatCount="indefinite" />
          </circle>
          <line x1="36" y1="34" x2="44" y2="34" stroke={C.blue} strokeWidth="2" strokeDasharray="3 3">
            <animate attributeName="stroke-dashoffset" values="0;6" dur="0.8s" repeatCount="indefinite" />
          </line>
          <circle cx="24" cy="34" r="4" fill={C.blue}>
            <animate attributeName="cx" values="24;30;24" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="56" cy="34" r="4" fill={C.blue}>
            <animate attributeName="cx" values="56;50;56" dur="3s" repeatCount="indefinite" />
          </circle>
          <path d="M34 54a12 12 0 0112 0" stroke={C.blue} strokeWidth="1.5" fill="none" opacity=".4">
            <animate attributeName="opacity" values=".2;.6;.2" dur="3s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>
    );
  }

  if (type === "api") {
    return (
      <div style={styles.wrap}>
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
          <rect x="8" y="28" width="24" height="24" rx="6" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5" />
          <rect x="48" y="28" width="24" height="24" rx="6" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5" />
          <line x1="32" y1="40" x2="48" y2="40" stroke={C.blue} strokeWidth="2">
            <animate attributeName="stroke-dasharray" values="0,16;16,0;16,0;0,16" dur="2.5s" repeatCount="indefinite" />
          </line>
          <circle cx="40" cy="40" r="3" fill={C.blue}>
            <animate attributeName="r" values="2;4;2" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="20" cy="40" r="3" fill={C.blue} opacity=".6">
            <animate attributeName="opacity" values=".3;1;.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="60" cy="40" r="3" fill={C.blue} opacity=".6">
            <animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <path d="M16 28V20a4 4 0 014-4h40a4 4 0 014 4v8" stroke={C.blue} strokeWidth="1" opacity=".25" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;8" dur="1s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>
    );
  }

  return null;
}

/* ─── ANIMATED DASHBOARD (Hero) ─── */
function AnimDashboard() {
  return (
    <div style={{
      background: C.white, borderRadius: 20, border: `1px solid ${C.borderLight}`,
      boxShadow: "0 8px 40px rgba(0,0,0,.06)", padding: "28px 32px",
      maxWidth: 780, margin: "0 auto", position: "relative", overflow: "hidden",
    }}>
      {/* Top bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6058" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA42" }} />
        </div>
        <div style={{ fontFamily: F.head, fontSize: 11, fontWeight: 600, color: C.textLight, letterSpacing: ".08em", textTransform: "uppercase" }}>AiAuksjon Dashboard</div>
        <div style={{ width: 60 }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr 1fr", gap: 16 }}>
        {/* Left: Gauge */}
        <div style={{ background: C.bg, borderRadius: 14, padding: "20px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 12 }}>Verdivurdering</div>
          <svg width="80" height="50" viewBox="0 0 80 50">
            <path d="M10 45 A30 30 0 0 1 70 45" fill="none" stroke={C.borderLight} strokeWidth="6" strokeLinecap="round" />
            <path d="M10 45 A30 30 0 0 1 70 45" fill="none" stroke={C.blue} strokeWidth="6" strokeLinecap="round" strokeDasharray="94" strokeDashoffset="15">
              <animate attributeName="stroke-dashoffset" values="94;15;15" dur="2s" fill="freeze" />
            </path>
          </svg>
          <div style={{ fontFamily: F.head, fontSize: 28, fontWeight: 700, color: C.blue, marginTop: 4, lineHeight: 1 }}><AC end="94" suffix="%" /></div>
          <div style={{ fontSize: 10, color: C.textLight, marginTop: 4, textTransform: "uppercase" }}>Treffsikkerhet</div>
        </div>

        {/* Center: Live chart */}
        <div style={{ background: C.bg, borderRadius: 14, padding: "20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: ".08em" }}>Salgsverdi siste 30 dager</span>
            <span style={{ fontFamily: F.head, fontSize: 18, fontWeight: 700, color: C.blue }}>kr <AC end="487" suffix="k" /></span>
          </div>
          <svg width="100%" height="80" viewBox="0 0 300 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={C.blue} stopOpacity=".15" />
                <stop offset="100%" stopColor={C.blue} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 60 Q30 55 60 48 T120 35 T180 42 T240 20 T300 12 V80 H0 Z" fill="url(#chartGrad)">
              <animate attributeName="d" values="M0 65 Q30 60 60 55 T120 50 T180 55 T240 45 T300 40 V80 H0 Z;M0 60 Q30 55 60 48 T120 35 T180 42 T240 20 T300 12 V80 H0 Z;M0 60 Q30 55 60 48 T120 35 T180 42 T240 20 T300 12 V80 H0 Z" dur="2s" fill="freeze" />
            </path>
            <polyline points="0,60 60,48 120,35 180,42 240,20 300,12" fill="none" stroke={C.blue} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <animate attributeName="stroke-dasharray" values="0,500;500,0" dur="2s" fill="freeze" />
            </polyline>
            <circle cx="300" cy="12" r="5" fill={C.white} stroke={C.blue} strokeWidth="2">
              <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* Right: Stats */}
        <div style={{ background: C.bg, borderRadius: 14, padding: "20px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.textLight, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 12 }}>Aktive auksjoner</div>
          <div style={{ fontFamily: F.head, fontSize: 36, fontWeight: 700, color: C.text, lineHeight: 1 }}><AC end="142" /></div>
          <div style={{ display: "flex", gap: 3, marginTop: 14, justifyContent: "center" }}>
            <div style={{ flex: 5, height: 7, borderRadius: 4, background: C.blue }}>
              <div style={{ height: "100%", borderRadius: 4, background: C.blue, animation: "pulseWidth 3s ease infinite" }} />
            </div>
            <div style={{ flex: 2, height: 7, borderRadius: 4, background: C.green }} />
            <div style={{ flex: 1, height: 7, borderRadius: 4, background: C.blueMid }} />
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 8, fontSize: 9, fontWeight: 700, textTransform: "uppercase" }}>
            <span style={{ color: C.blue }}>78% Solgt</span>
            <span style={{ color: C.green }}>15% Pågår</span>
          </div>
          <div style={{ marginTop: 14, fontSize: 12 }}>
            <span style={{ color: C.green, fontWeight: 700 }}>+12%</span>
            <span style={{ color: C.textLight, fontSize: 10, marginLeft: 4 }}>SISTE MÅNED</span>
          </div>
        </div>
      </div>

      {/* Bottom live ticker */}
      <div style={{ marginTop: 16, display: "flex", gap: 12, overflow: "hidden" }}>
        {["Konkursbo #412 — Solgt kr 234.000", "CNC-maskin — 3 budgivere aktive", "Restlager Stavanger — AI-analyse fullført", "Varebil 2021 — Auksjon starter om 2t"].map((t, i) => (
          <div key={i} style={{
            flexShrink: 0, padding: "8px 16px", borderRadius: 8,
            background: i === 1 ? C.blueLight : C.bg,
            border: `1px solid ${i === 1 ? C.blueMid : C.borderLight}`,
            fontSize: 11, fontWeight: 600, color: i === 1 ? C.blue : C.textMid,
            whiteSpace: "nowrap",
            animation: `tickerSlide ${12 + i}s linear infinite`,
            animationDelay: `${i * -3}s`,
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

/* ─── LIVE AUCTION ROOM ─── */
function VideoPlayer() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(iv);
  }, []);

  const bids = [
    { time: "14:32:01", user: "KJØPER_A7", amount: "186.000", isNew: false },
    { time: "14:32:18", user: "KJØPER_M3", amount: "192.500", isNew: false },
    { time: "14:32:44", user: "KJØPER_R1", amount: "198.000", isNew: false },
    { time: "14:33:02", user: "KJØPER_A7", amount: "205.000", isNew: false },
    { time: "14:33:19", user: "KJØPER_K9", amount: "212.000", isNew: true },
  ];

  const visibleBids = bids.slice(0, Math.min(bids.length, 2 + (tick % 4)));
  const currentBid = visibleBids[visibleBids.length - 1];
  const progress = Math.min(92, 60 + tick * 3 % 35);
  const countdown = Math.max(0, 47 - (tick % 60));
  const mm = String(Math.floor(countdown / 60)).padStart(2, "0");
  const ss = String(countdown % 60).padStart(2, "0");

  return (
    <div style={{
      borderRadius: 20, overflow: "hidden",
      background: "#0A0E17", border: "1px solid #1C2333",
      boxShadow: "0 8px 48px rgba(0,0,0,.3)",
    }}>
      {/* Top bar */}
      <div style={{
        padding: "12px 24px", borderBottom: "1px solid #1C2333",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444", animation: "pulse 1.5s ease infinite" }} />
          <span style={{ fontFamily: F.head, fontSize: 10, fontWeight: 600, color: "#EF4444", letterSpacing: ".08em" }}>LIVE</span>
          <span style={{ fontFamily: F.body, fontSize: 10, color: "#4A5568", letterSpacing: ".04em", marginLeft: 4 }}>AUKSJON #1847</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontFamily: F.body, fontSize: 10, color: "#4A5568", letterSpacing: ".04em" }}>5 BUDGIVERE</span>
          <div style={{ fontFamily: F.head, fontSize: 13, fontWeight: 600, color: countdown < 15 ? "#EF4444" : "#22D3EE", letterSpacing: ".06em" }}>
            {mm}:{ss}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 20 }}>

        {/* Left — Asset info */}
        <div>
          {/* Asset card */}
          <div style={{
            background: "#0F1420", borderRadius: 14, border: "1px solid #1C2333",
            padding: "20px", marginBottom: 16,
          }}>
            <div style={{ fontFamily: F.body, fontSize: 9, color: "#4A5568", letterSpacing: ".08em", marginBottom: 8 }}>OBJEKT</div>
            <div style={{ fontFamily: F.head, fontSize: 16, fontWeight: 700, color: "#E2E8F0", marginBottom: 4 }}>CNC FRESEMASKIN</div>
            <div style={{ fontFamily: F.body, fontSize: 11, color: "#7B8BA4", marginBottom: 14 }}>Haas VF-2 · 2019 · 4.200 timer</div>

            {/* Mini stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "AI-VERDI", val: "kr 210.000", c: C.blue },
                { label: "STARTPRIS", val: "kr 150.000", c: "#7B8BA4" },
                { label: "VISNINGER", val: "847", c: "#22D3EE" },
                { label: "FØLGERE", val: "23", c: "#22D3EE" },
              ].map((s, i) => (
                <div key={i} style={{ padding: "8px 10px", background: "#0A0E17", borderRadius: 8, border: "1px solid #1C2333" }}>
                  <div style={{ fontFamily: F.body, fontSize: 8, color: "#4A5568", letterSpacing: ".08em" }}>{s.label}</div>
                  <div style={{ fontFamily: F.head, fontSize: 12, fontWeight: 600, color: s.c, marginTop: 2 }}>{s.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ padding: "14px 16px", background: "#0F1420", borderRadius: 10, border: "1px solid #1C2333" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: F.body, fontSize: 9, color: "#4A5568", letterSpacing: ".06em" }}>AUKSJONSPROGRESJON</span>
              <span style={{ fontFamily: F.head, fontSize: 10, fontWeight: 600, color: C.blue }}>{progress}%</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: "#1C2333" }}>
              <div style={{
                height: "100%", borderRadius: 3,
                background: `linear-gradient(90deg, ${C.blue}, #22D3EE)`,
                width: `${progress}%`,
                transition: "width 1.5s cubic-bezier(.22,1,.36,1)",
                boxShadow: "0 0 12px rgba(37,99,235,.3)",
              }} />
            </div>
          </div>
        </div>

        {/* Right — Live bid feed */}
        <div>
          {/* Current bid — big */}
          <div style={{
            background: `linear-gradient(135deg, rgba(37,99,235,0.1), rgba(34,211,238,0.05))`,
            border: "1px solid rgba(37,99,235,0.2)", borderRadius: 14,
            padding: "20px 24px", textAlign: "center", marginBottom: 16,
          }}>
            <div style={{ fontFamily: F.body, fontSize: 9, color: C.blue, letterSpacing: ".1em", marginBottom: 6 }}>HØYESTE BUD</div>
            <div style={{
              fontFamily: F.head, fontSize: 36, fontWeight: 700, color: "#fff",
              lineHeight: 1, letterSpacing: ".02em",
            }}>
              kr {currentBid?.amount || "186.000"}
            </div>
            <div style={{ fontFamily: F.body, fontSize: 10, color: "#7B8BA4", marginTop: 6 }}>
              av <span style={{ color: "#22D3EE" }}>{currentBid?.user || "KJØPER_A7"}</span> · {currentBid?.time || "14:32:01"}
            </div>
          </div>

          {/* Bid history */}
          <div style={{
            background: "#0F1420", borderRadius: 12, border: "1px solid #1C2333",
            padding: "14px 16px", maxHeight: 160, overflow: "hidden",
          }}>
            <div style={{ fontFamily: F.body, fontSize: 9, color: "#4A5568", letterSpacing: ".08em", marginBottom: 10 }}>BUDHISTORIKK</div>
            {[...visibleBids].reverse().map((b, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "7px 10px", borderRadius: 6, marginBottom: 4,
                background: i === 0 ? "rgba(37,99,235,0.08)" : "transparent",
                border: i === 0 ? "1px solid rgba(37,99,235,0.15)" : "1px solid transparent",
                transition: "all .5s",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {i === 0 && <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.blue, boxShadow: `0 0 8px ${C.blue}` }} />}
                  <span style={{ fontFamily: F.head, fontSize: 10, fontWeight: 500, color: i === 0 ? "#22D3EE" : "#7B8BA4", letterSpacing: ".04em" }}>{b.user}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: F.head, fontSize: 11, fontWeight: 600, color: i === 0 ? "#fff" : "#7B8BA4" }}>kr {b.amount}</span>
                  <span style={{ fontFamily: F.body, fontSize: 8, color: "#4A5568" }}>{b.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom activity bar */}
      <div style={{
        padding: "10px 24px", borderTop: "1px solid #1C2333",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { icon: "●", label: "AI-ANALYSE AKTIV", c: C.green },
            { icon: "◆", label: "KJØPERMATCHING", c: "#22D3EE" },
            { icon: "▲", label: "BUDOVERVÅKING", c: C.blue },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontSize: 6, color: s.c }}>{s.icon}</span>
              <span style={{ fontFamily: F.body, fontSize: 9, color: "#4A5568", letterSpacing: ".04em" }}>{s.label}</span>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: F.head, fontSize: 9, color: "#4A5568", letterSpacing: ".06em" }}>
          SANNTID · SIKRET FORBINDELSE
        </div>
      </div>
    </div>
  );
}


/* ─── STEP ANIMATION ─── */
function StepAnim({ step }) {
  if (step === 0) {
    return (
      <svg width="100%" height="120" viewBox="0 0 400 120" style={{ display: "block", margin: "16px auto 0" }}>
        <rect x="40" y="20" width="120" height="80" rx="10" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5">
          <animate attributeName="opacity" values="0;1" dur="0.5s" fill="freeze" />
        </rect>
        <rect x="55" y="35" width="90" height="8" rx="4" fill={C.blueMid}>
          <animate attributeName="width" values="0;90" dur="0.8s" fill="freeze" begin="0.3s" />
        </rect>
        <rect x="55" y="50" width="70" height="8" rx="4" fill={C.blueMid}>
          <animate attributeName="width" values="0;70" dur="0.8s" fill="freeze" begin="0.5s" />
        </rect>
        <rect x="55" y="65" width="50" height="8" rx="4" fill={C.blueMid}>
          <animate attributeName="width" values="0;50" dur="0.8s" fill="freeze" begin="0.7s" />
        </rect>
        <g>
          <animate attributeName="opacity" values="0;1" dur="0.5s" fill="freeze" begin="0.4s" />
          <rect x="200" y="20" width="80" height="80" rx="10" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5" />
          <rect x="212" y="32" width="56" height="42" rx="4" fill={C.blueMid} />
          <text x="240" y="80" textAnchor="middle" fill={C.blue} fontSize="9" fontWeight="700">.JPG</text>
        </g>
        <line x1="320" y1="60" x2="370" y2="60" stroke={C.blue} strokeWidth="2" strokeDasharray="6 4">
          <animate attributeName="stroke-dashoffset" values="10;0" dur="0.5s" repeatCount="indefinite" />
        </line>
        <circle cx="370" cy="60" r="8" fill={C.blue} opacity=".15">
          <animate attributeName="r" values="6;10;6" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <text x="370" y="64" textAnchor="middle" fill={C.blue} fontSize="10" fontWeight="700">→</text>
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg width="100%" height="120" viewBox="0 0 400 120" style={{ display: "block", margin: "16px auto 0" }}>
        <circle cx="200" cy="60" r="35" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5">
          <animate attributeName="r" values="30;38;30" dur="2s" repeatCount="indefinite" />
        </circle>
        <text x="200" y="55" textAnchor="middle" fill={C.blue} fontSize="10" fontWeight="700">AI</text>
        <text x="200" y="70" textAnchor="middle" fill={C.textLight} fontSize="8">ANALYSE</text>
        {[{x:80,y:40,l:"DATA"},{x:80,y:80,l:"BILDER"},{x:320,y:40,l:"PRIS"},{x:320,y:80,l:"MATCH"}].map((p,i) => (
          <g key={i}>
            <line x1={p.x > 200 ? 235 : 165} y1="60" x2={p.x} y2={p.y} stroke={C.blue} strokeWidth="1" opacity=".3">
              <animate attributeName="opacity" values=".1;.5;.1" dur="2s" repeatCount="indefinite" begin={`${i*0.3}s`} />
            </line>
            <circle cx={p.x} cy={p.y} r="18" fill={C.white} stroke={C.blue} strokeWidth="1">
              <animate attributeName="r" values="16;20;16" dur="2s" repeatCount="indefinite" begin={`${i*0.3}s`} />
            </circle>
            <text x={p.x} y={p.y+4} textAnchor="middle" fill={C.blue} fontSize="8" fontWeight="700">{p.l}</text>
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg width="100%" height="120" viewBox="0 0 400 120" style={{ display: "block", margin: "16px auto 0" }}>
      <rect x="100" y="15" width="200" height="90" rx="12" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5" />
      <text x="200" y="40" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="700">AUKSJON #412</text>
      <rect x="130" y="50" width="140" height="6" rx="3" fill={C.blueMid} />
      <rect x="130" y="50" width="0" height="6" rx="3" fill={C.blue}>
        <animate attributeName="width" values="0;100;140;140" dur="3s" repeatCount="indefinite" />
      </rect>
      <text x="200" y="78" textAnchor="middle" fill={C.blue} fontSize="10" fontWeight="700">
        3 BUDGIVERE
      </text>
      <text x="200" y="94" textAnchor="middle" fill={C.green} fontSize="11" fontWeight="700">
        SOLGT — KR 234.000
        <animate attributeName="opacity" values="0;0;1;1" dur="3s" repeatCount="indefinite" />
      </text>
      {[60,340].map((x,i) => (
        <g key={i}>
          <circle cx={x} cy="60" r="14" fill={C.white} stroke={C.blue} strokeWidth="1">
            <animate attributeName="r" values="12;16;12" dur="2s" repeatCount="indefinite" begin={`${i*0.5}s`} />
          </circle>
          <text x={x} y="64" textAnchor="middle" fill={C.blue} fontSize="16">👤</text>
          <line x1={x > 200 ? 300 : 100} y1="60" x2={x} y2="60" stroke={C.blue} strokeWidth="1" strokeDasharray="4 3">
            <animate attributeName="stroke-dashoffset" values="0;7" dur="0.8s" repeatCount="indefinite" />
          </line>
        </g>
      ))}
    </svg>
  );
}

/* ─── ICONS (simple) ─── */
const Ii = {
  arrow: () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  plus: (c=C.blue) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke={c} strokeWidth="1.5"/><path d="M12 8v8M8 12h8" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  close: (c=C.blue) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill={c} opacity=".1" stroke={c} strokeWidth="1.5"/><path d="M15 9l-6 6M9 9l6 6" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  court: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M16 4l10 6H6l10-6z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/><path d="M8 10v12M13 10v12M19 10v12M24 10v12" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><rect x="5" y="22" width="22" height="3" rx="1" stroke={c} strokeWidth="1.5"/></svg>,
  factory: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M4 26V14l6-4v6l6-4v6l6-4v12H4z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/><rect x="24" y="8" width="4" height="18" rx="1" stroke={c} strokeWidth="1.5"/></svg>,
  fork: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M10 4v8a4 4 0 004 4v0a4 4 0 004-4V4" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><path d="M14 16v12M14 4v5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  truck: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><rect x="3" y="10" width="16" height="12" rx="2" stroke={c} strokeWidth="1.5"/><path d="M19 15h5l4 5v2a2 2 0 01-2 2h-7" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/><circle cx="9" cy="24" r="2.5" stroke={c} strokeWidth="1.5"/><circle cx="23" cy="24" r="2.5" stroke={c} strokeWidth="1.5"/></svg>,
  box: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><path d="M4 11l12-6 12 6-12 6-12-6z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/><path d="M4 11v10l12 6V17M28 11v10l-12 6V17" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  bldg: (c=C.blue) => <svg width="24" height="24" viewBox="0 0 32 32" fill="none"><rect x="6" y="4" width="12" height="24" rx="2" stroke={c} strokeWidth="1.5"/><rect x="18" y="12" width="8" height="16" rx="2" stroke={c} strokeWidth="1.5"/></svg>,
  bolt: (c=C.blue) => <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path d="M15 3L6 16h7l-2 9 11-13h-7l2-9z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  trend: (c=C.blue) => <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path d="M4 22l7-8 4 4 9-11" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M18 7h6v6" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  checkS: (c=C.blue) => <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path d="M14 3L5 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-4z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 14l3 3 5-6" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  gavel: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14.5 5.5l4 4" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><rect x="11" y="2" width="4" height="8" rx="1" transform="rotate(45 11 2)" stroke={c} strokeWidth="1.5"/><path d="M6 17l5-5M3 21h8M7 21v-2" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  bank: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V11M9 21V11M15 21V11M19 21V11" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><path d="M12 3l10 6H2l10-6z" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  brief: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="12" rx="2" stroke={c} strokeWidth="1.5"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" stroke={c} strokeWidth="1.5"/></svg>,
  land: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke={c} strokeWidth="1.5"/><path d="M4 9h16" stroke={c} strokeWidth="1.5"/></svg>,
  srch: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke={c} strokeWidth="1.5"/><path d="M16 16l5 5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  plug: (c=C.blue) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M8 3v4M16 3v4" stroke={c} strokeWidth="1.5" strokeLinecap="round"/><path d="M6 7h12v4a6 6 0 01-6 6v0a6 6 0 01-6-6V7z" stroke={c} strokeWidth="1.5"/><path d="M12 17v4" stroke={c} strokeWidth="1.5" strokeLinecap="round"/></svg>,
};

function Ico({ children, sz = 42 }) {
  return <div style={{ width: sz, height: sz, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10, background: C.blueLight, border: `1px solid ${C.blueMid}`, flexShrink: 0 }}>{children}</div>;
}

/* ─── INJECT STYLES ─── */
const injectStyles = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("aa-fin2")) return;
  const s = document.createElement("style");
  s.id = "aa-fin2";
  s.textContent = `

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:${C.bg};color:${C.text};font-family:${F.body};font-size:16px;line-height:1.7;-webkit-font-smoothing:antialiased;overflow-x:hidden}
::selection{background:${C.blue};color:#fff}
.w{max-width:1200px;margin:0 auto;padding:0 32px}
@media(max-width:768px){.w{padding:0 20px}}
.sec{padding:110px 0;position:relative}
@media(max-width:768px){.sec{padding:72px 0}}
.dot-bg{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,${C.border} 1px,transparent 1px);background-size:28px 28px;opacity:.5;mask-image:radial-gradient(ellipse 80% 60% at 50% 30%,black 10%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 30%,black 10%,transparent 70%)}
.h-sec{font-family:${F.head};font-weight:700;font-size:clamp(30px,4vw,48px);line-height:1.1;letter-spacing:0.02em;text-transform:uppercase;color:${C.text}}
.h-sec .bl{color:${C.blue}}
.h-sub{font-family:${F.body};font-size:14px;color:${C.textLight};letter-spacing:.05em;text-transform:uppercase;font-weight:500;line-height:1.75;max-width:600px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 30px;border-radius:6px;font-family:${F.body};font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;text-decoration:none;cursor:pointer;border:2px dashed transparent;transition:all .3s cubic-bezier(.22,1,.36,1)}
.btn-p{background:${C.blue};color:#fff;border:2px dashed ${C.blue};box-shadow:0 2px 12px rgba(37,99,235,.15)}
.btn-p:hover{background:${C.blueDark};border-color:${C.blueDark};transform:translateY(-2px);box-shadow:0 6px 24px rgba(37,99,235,.2)}
.btn-s{background:transparent;color:${C.text};border:2px dashed ${C.border}}
.btn-s:hover{border-color:${C.blue};color:${C.blue};transform:translateY(-1px)}
.crd{background:${C.white};border:1px solid ${C.borderLight};border-radius:16px;padding:36px;transition:all .35s cubic-bezier(.22,1,.36,1);box-shadow:0 1px 3px rgba(0,0,0,.03)}
.crd:hover{box-shadow:0 12px 40px rgba(0,0,0,.06);transform:translateY(-3px);border-color:${C.blueMid}}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:900px){.g3{grid-template-columns:1fr 1fr}}
@media(max-width:768px){.g2{grid-template-columns:1fr}.g3{grid-template-columns:1fr}}
.div-line{height:1px;background:linear-gradient(90deg,transparent 5%,${C.border} 50%,transparent 95%)}
.step-n{width:56px;height:56px;display:flex;align-items:center;justify-content:center;border:2px dashed ${C.border};border-radius:14px;font-family:${F.head};font-size:20px;font-weight:700;color:${C.textLight};transition:all .3s;flex-shrink:0;cursor:pointer}
.step-n.act{border-color:${C.blue};color:${C.blue};background:${C.blueLight};border-style:solid}
.faq-item{background:${C.white};border:1px solid ${C.borderLight};border-radius:12px;margin-bottom:12px;overflow:hidden;transition:box-shadow .3s,border-color .3s;cursor:pointer}
.faq-item:hover{box-shadow:0 4px 16px rgba(0,0,0,.04);border-color:${C.blueMid}}
.faq-q{display:flex;align-items:center;gap:16px;padding:22px 28px;font-family:${F.head};font-size:14px;font-weight:600;color:${C.text};text-transform:uppercase;letter-spacing:.04em}
.faq-a{overflow:hidden;transition:max-height .5s cubic-bezier(.22,1,.36,1),opacity .4s}
.faq-ai{padding:0 28px 22px 60px;font-family:${F.body};color:${C.textMid};font-size:14px;line-height:1.85}
@keyframes tickerSlide{0%{transform:translateX(0)}100%{transform:translateX(-120%)}}
@keyframes eqBar{0%{height:8px}100%{height:28px}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
  `;
  document.head.appendChild(s);
};

/* ═══════════════ PAGE COMPONENTS ═══════════════ */

function Nav() {
  const [sc, setSc] = useState(false);
  useEffect(() => { const h = () => setSc(window.scrollY > 40); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: sc ? "rgba(244,245,249,0.85)" : "rgba(244,245,249,0.5)", backdropFilter: "blur(16px) saturate(1.3)", borderBottom: `1px solid ${sc ? C.border : "transparent"}`, transition: "all .4s" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <Logo size={34} />
          <span style={{ fontFamily: F.head, fontSize: 18, fontWeight: 700, color: C.text, letterSpacing: ".03em" }}>AIAUKSJON</span>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", gap: 24 }}>
            {[["Funksjoner","#features"],["Prosess","#prosess"],["Om","#om"],["FAQ","#faq"]].map(([l,h]) => (
              <a key={l} href={h} style={{ fontFamily: F.head, fontSize: 12, fontWeight: 500, color: C.textMid, textDecoration: "none", letterSpacing: ".06em", textTransform: "uppercase", transition: "color .2s" }}
                onMouseEnter={e => e.target.style.color = C.blue} onMouseLeave={e => e.target.style.color = C.textMid}>{l}</a>
            ))}
          </div>
          <a href="#demo" className="btn btn-p" style={{ padding: "10px 22px", fontSize: 11 }}>BE OM DEMO</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="sec" style={{ paddingTop: 150, paddingBottom: 60, overflow: "hidden" }}>
      <div className="dot-bg" />
      <div className="w" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <R><h1 className="h-sec" style={{ fontSize: "clamp(38px,5.5vw,64px)", marginBottom: 20 }}>AUTOMATISER DINE<br /><span className="bl">AUKSJONER MED AI</span></h1></R>
        <R delay={0.12}><p className="h-sub" style={{ margin: "0 auto 32px" }}>Verdivurdering, kjøpermatching og salgsprosessen for konkursbo, maskiner og bedriftsutstyr — alt i én plattform.</p></R>
        <R delay={0.2}><a href="#demo" className="btn btn-p">BE OM DEMO {Ii.arrow()}</a></R>
        <R delay={0.35} style={{ marginTop: 56 }}><AnimDashboard /></R>
      </div>
    </header>
  );
}

function Features() {
  const items = [
    { type: "infra", t: "Infrastruktur", d: "Teknologien bak auksjonene. Markedsplassen kan ligge på andre portaler." },
    { type: "brain", t: "AI-prosessering", d: "Analyserer objekter, foreslår startpris, genererer annonser og matcher kjøpere." },
    { type: "chart", t: "Verdivurdering", d: "Historiske salgsdata og maskinlæring for presis estimering av markedsverdi." },
    { type: "shield", t: "Budovervåking", d: "Overvåker budrunder i sanntid, identifiserer mønstre og sikrer rettferdighet." },
    { type: "match", t: "Kjøpermatching", d: "Kobler eiendeler med kjøpere basert på bransje, historikk og budsjett." },
    { type: "api", t: "API-integrasjon", d: "Integrer med eksisterende systemer. Bostyrere og banker kobler til arbeidsflyt." },
  ];
  return (
    <section className="sec" style={{ background: C.white }} id="features">
      <div className="w">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <R><h2 className="h-sec">VÅRE <span className="bl">FUNKSJONER</span></h2></R>
        </div>
        <div className="g3">
          {items.map((c, i) => (
            <R key={i} delay={i * 0.06}>
              <div className="crd" style={{ textAlign: "center", height: "100%" }}>
                <AnimIcon type={c.type} />
                <h3 style={{ fontFamily: F.head, fontSize: 15, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 10 }}>{c.t}</h3>
                <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.8 }}>{c.d}</p>
              </div>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const [active, setActive] = useState(0);
  const steps = [
    { n: "01", t: "REGISTRER EIENDELER", d: "Legg inn informasjon og last opp bilder. Systemet tar imot data om type, tilstand og lokasjon." },
    { n: "02", t: "AI ANALYSERER", d: "Systemet sammenligner med historiske salg, markedsdata og kjøperprofiler for presis verdivurdering." },
    { n: "03", t: "AUKSJON & SALG", d: "Komplett auksjon opprettes automatisk. Kjøpere varsles, budrunde gjennomføres digitalt." },
  ];
  return (
    <section className="sec" style={{ background: C.bg }} id="prosess">
      <div className="w">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <R><h2 className="h-sec">HVORDAN AIAUKSJON <span className="bl">FUNGERER</span></h2></R>
        </div>
        <R>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 36 }}>
            {steps.map((s, i) => (
              <div key={i} className={`step-n ${i === active ? "act" : ""}`} onClick={() => setActive(i)}>{s.n}</div>
            ))}
          </div>
        </R>
        <R delay={0.1}>
          <div style={{ maxWidth: 680, margin: "0 auto", background: C.white, borderRadius: 18, border: `1px solid ${C.borderLight}`, padding: "36px 44px", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,.04)" }}>
            <h3 style={{ fontFamily: F.head, fontSize: 18, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 8 }}>{steps[active].t}</h3>
            <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.85, marginBottom: 0 }}>{steps[active].d}</p>
            <StepAnim step={active} key={active} />
            <div style={{ marginTop: 20 }}>
              <a href="#demo" className="btn btn-p" style={{ fontSize: 11 }}>KOM I GANG</a>
            </div>
          </div>
        </R>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="sec" style={{ background: C.white }} id="om">
      <div className="w">
        <div className="g2" style={{ alignItems: "center", gap: 48 }}>
          <R>
            <div>
              <h2 className="h-sec" style={{ textAlign: "left", marginBottom: 20 }}>HISTORIEN BAK<br /><span className="bl">AIAUKSJON</span></h2>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.85, textTransform: "uppercase", letterSpacing: ".03em", marginBottom: 12 }}>
                En moderne auksjonsplattform bygget for å automatisere salg av eiendeler. Presisjon, hastighet og pålitelighet i hver auksjon.
              </p>
              <p style={{ fontSize: 13, color: C.textLight, lineHeight: 1.85, textTransform: "uppercase", letterSpacing: ".03em", marginBottom: 28 }}>
                Verktøyene til å selge raskere, til bedre pris, uten operasjonell friksjon.
              </p>
              <a href="#demo" className="btn btn-p" style={{ fontSize: 11 }}>KOM I GANG</a>
            </div>
          </R>
          <R delay={0.15}><VideoPlayer /></R>
        </div>
        <R delay={0.2}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, marginTop: 56, borderTop: `1px solid ${C.border}`, paddingTop: 36 }}>
            {[{ end: "85", suf: "%", d: "RASKERE PROSESS" },{ end: "3", suf: "x", d: "FLERE KJØPERE" },{ end: "100", suf: "%", d: "DIGITAL PROSESS" },{ end: "24", suf: "/7", d: "TILGJENGELIG" }].map((s, i) => (
              <div key={i} style={{ textAlign: "left", borderLeft: i > 0 ? `1px solid ${C.border}` : "none", paddingLeft: i > 0 ? 28 : 0 }}>
                <div style={{ fontFamily: F.head, fontSize: 38, fontWeight: 700, color: C.blue, lineHeight: 1 }}><AC end={s.end} suffix={s.suf} /></div>
                <div style={{ fontSize: 10, color: C.textLight, marginTop: 8, fontWeight: 600, letterSpacing: ".06em" }}>{s.d}</div>
              </div>
            ))}
          </div>
        </R>
      </div>
    </section>
  );
}

function UseCases() {
  const cases = [
    { icon: Ii.court(), t: "Konkursbo", d: "Bostyrere registrerer eiendeler. Systemet håndterer alt." },
    { icon: Ii.factory(), t: "Industrimaskiner", d: "AI matcher tungt maskineri med bransjekjøpere." },
    { icon: Ii.fork(), t: "Restaurantutstyr", d: "Målrettet auksjon til bransjeaktører." },
    { icon: Ii.truck(), t: "Kjøretøy", d: "AI-basert verdivurdering av alle typer kjøretøy." },
    { icon: Ii.box(), t: "Restlager", d: "Systemet finner volumkjøpere automatisk." },
    { icon: Ii.bldg(), t: "Offentlige salg", d: "I tråd med anskaffelsesregelverket." },
  ];
  return (
    <section className="sec" style={{ background: C.bg }}>
      <div className="w">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <R><h2 className="h-sec">BRUKSOMRÅDER FOR <span className="bl">AIAUKSJON</span></h2></R>
        </div>
        <div className="g3">
          {cases.map((c, i) => (
            <R key={i} delay={i * 0.05}>
              <div className="crd" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <Ico sz={44}>{c.icon}</Ico>
                <div>
                  <h3 style={{ fontFamily: F.head, fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 4 }}>{c.t}</h3>
                  <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.75 }}>{c.d}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  const a = [
    { icon: Ii.gavel(), r: "Bostyrere", d: "Dokumenterbar markedsverdi og raskere oppgjør." },
    { icon: Ii.bank(), r: "Banker", d: "Transparent prising med full sporbarhet." },
    { icon: Ii.brief(), r: "Bedrifter", d: "Automatisert auksjon av brukt utstyr." },
    { icon: Ii.land(), r: "Kommuner", d: "Salg etter offentlig regelverk." },
    { icon: Ii.srch(), r: "Investorer", d: "AI-assistert søk og varsling." },
    { icon: Ii.plug(), r: "Plattformer", d: "Integrer som teknologilag." },
  ];
  return (
    <section className="sec" style={{ background: C.white }}>
      <div className="w">
        <div style={{ textAlign: "center", marginBottom: 48 }}><R><h2 className="h-sec">HVEM BRUKER <span className="bl">SYSTEMET</span></h2></R></div>
        <div className="g3">{a.map((x, i) => (
          <R key={i} delay={i * 0.05}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "22px 24px", borderRadius: 14, background: C.bg, border: `1px solid ${C.borderLight}`, transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.05)"; e.currentTarget.style.borderColor = C.blueMid; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = C.borderLight; }}>
              <Ico sz={38}>{x.icon}</Ico>
              <div>
                <h3 style={{ fontFamily: F.head, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 3 }}>{x.r}</h3>
                <p style={{ fontSize: 12, color: C.textMid, lineHeight: 1.75 }}>{x.d}</p>
              </div>
            </div>
          </R>
        ))}</div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const faqs = [
    { q: "HVA ER AIAUKSJON?", a: "En teknologiplattform som bruker kunstig intelligens til å automatisere auksjonsprosesser — verdivurdering, annonseopprettelse, kjøpermatching og budhåndtering." },
    { q: "HVORDAN FUNGERER AI-AUKSJON?", a: "Registrer eiendeler med bilder og info. AI analyserer, verdivurderer, genererer annonser og matcher kjøpere. Auksjonen gjennomføres automatisk." },
    { q: "HVEM KAN BRUKE SYSTEMET?", a: "Bostyrere, advokater, banker, bedrifter, kommuner, investorer og plattformer." },
    { q: "HVORDAN SELGE KONKURSBO?", a: "Bostyreren registrerer eiendeler. Systemet håndterer verdivurdering, auksjon og dokumentasjon digitalt." },
    { q: "KAN DET INTEGRERES?", a: "Ja. API-basert og kan integreres med eksisterende systemer og markedsplasser." },
  ];
  return (
    <section className="sec" style={{ background: C.bg }} id="faq">
      <div className="w">
        <div className="g2" style={{ gap: 48, alignItems: "flex-start" }}>
          <R><div style={{ position: "sticky", top: 100 }}>
            <h2 className="h-sec" style={{ textAlign: "left", marginBottom: 20 }}>SVAR<br /><span className="bl">FOR DEG</span></h2>
            <p style={{ fontSize: 12, color: C.textMid, lineHeight: 1.85, textTransform: "uppercase", letterSpacing: ".03em", marginBottom: 24 }}>Svar på de vanligste spørsmålene om AiAuksjon.</p>
            <a href="mailto:kontakt@aiauksjon.no" className="btn btn-p" style={{ fontSize: 11 }}>FÅ SUPPORT</a>
          </div></R>
          <div>{faqs.map((f, i) => (
            <R key={i} delay={i * 0.04}><div className="faq-item" onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-q"><span style={{ flexShrink: 0 }}>{open === i ? Ii.close() : Ii.plus()}</span><span>{f.q}</span></div>
              <div className="faq-a" style={{ maxHeight: open === i ? 300 : 0, opacity: open === i ? 1 : 0 }}><div className="faq-ai">{f.a}</div></div>
            </div></R>
          ))}</div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="sec" style={{ background: C.white }} id="demo">
      <div className="w" style={{ textAlign: "center" }}>
        <R><div style={{ maxWidth: 680, margin: "0 auto", padding: "56px 48px", borderRadius: 20, background: C.bg, border: `1px solid ${C.border}` }}>
          <h2 className="h-sec" style={{ marginBottom: 14 }}>KLAR TIL Å <span className="bl">STARTE?</span></h2>
          <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.85, marginBottom: 28, textTransform: "uppercase", letterSpacing: ".03em" }}>Ta kontakt for en demo tilpasset din bransje.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:kontakt@aiauksjon.no" className="btn btn-p">BE OM DEMO {Ii.arrow()}</a>
            <a href="mailto:kontakt@aiauksjon.no?subject=Start" className="btn btn-s">START AUKSJON</a>
          </div>
        </div></R>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "44px 0", borderTop: `1px solid ${C.border}`, background: C.bg }}>
      <div className="w" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Logo size={24} />
          <span style={{ fontFamily: F.head, fontSize: 14, fontWeight: 700, color: C.textMid, letterSpacing: ".03em" }}>AIAUKSJON</span>
        </div>
        <div style={{ fontSize: 11, color: C.textLight }}>© {new Date().getFullYear()} AiAuksjon. Alle rettigheter reservert.</div>
      </div>
    </footer>
  );
}

function LD() {
  const d1 = {"@context":"https://schema.org","@type":"SoftwareApplication","name":"AiAuksjon","url":"https://aiauksjon.no","applicationCategory":"BusinessApplication","operatingSystem":"Web","description":"AI-drevet auksjonsplattform for konkursbo, industrimaskiner og bedriftsutstyr.","provider":{"@type":"Organization","name":"AiAuksjon","url":"https://aiauksjon.no","contactPoint":{"@type":"ContactPoint","email":"kontakt@aiauksjon.no","contactType":"sales"}}};
  const d2 = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Hva er AiAuksjon?","acceptedAnswer":{"@type":"Answer","text":"En teknologiplattform som bruker kunstig intelligens til å automatisere auksjonsprosesser."}},{"@type":"Question","name":"Hvordan fungerer AI-auksjon?","acceptedAnswer":{"@type":"Answer","text":"Registrer eiendeler, AI analyserer og verdivurderer, oppretter auksjon og matcher kjøpere automatisk."}},{"@type":"Question","name":"Hvem kan bruke systemet?","acceptedAnswer":{"@type":"Answer","text":"Bostyrere, advokater, banker, bedrifter, kommuner, investorer og plattformer."}},{"@type":"Question","name":"Hvordan selge konkursbo?","acceptedAnswer":{"@type":"Answer","text":"Registrer eiendeler fra boet. Systemet håndterer verdivurdering, auksjon og dokumentasjon digitalt."}}]};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(d1)}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(d2)}} /></>;
}

/* ═══════════════ MAIN ═══════════════ */
export default function AiAuksjonPage() {
  useEffect(() => { injectStyles(); }, []);
  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>
      <LD /><SB /><Nav />
      <Hero />
      <div className="div-line" />
      <Features />
      <div className="div-line" />
      <HowItWorks />
      <div className="div-line" />
      <About />
      <div className="div-line" />
      <UseCases />
      <div className="div-line" />
      <WhoFor />
      <div className="div-line" />
      <FAQ />
      <div className="div-line" />
      <CTA />
      <Footer />
    </div>
  );
}
