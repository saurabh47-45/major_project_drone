import { useState, useRef, useEffect, useCallback } from "react";

// ── Dummy Drone Data ──────────────────────────────────────────────────────────
const DRONES = [
  { id: "DRN-01", battery: 92, signal: "5G", strength: 98, location: "Central Ring Road — Node 3", altitude: 118, speed: 14, status: "active",   vehicles: 284, zone: "ZONE-A" },
  { id: "DRN-02", battery: 74, signal: "5G", strength: 91, location: "Highway 7 — Exit 22",        altitude: 135, speed: 0,  status: "hovering", vehicles: 156, zone: "ZONE-B" },
  { id: "DRN-03", battery: 61, signal: "4G", strength: 73, location: "Main Artery — Sector 9",     altitude: 98,  speed: 22, status: "active",   vehicles: 312, zone: "ZONE-C" },
  { id: "DRN-04", battery: 88, signal: "5G", strength: 95, location: "Bridge Approach — South",    altitude: 142, speed: 18, status: "active",   vehicles: 198, zone: "ZONE-A" },
  { id: "DRN-05", battery: 43, signal: "4G", strength: 61, location: "Market Street — Block 3",    altitude: 87,  speed: 9,  status: "active",   vehicles: 421, zone: "ZONE-D" },
  { id: "DRN-06", battery: 97, signal: "5G", strength: 99, location: "East Avenue — Parking Z2",  altitude: 110, speed: 0,  status: "hovering", vehicles: 67,  zone: "ZONE-B" },
  { id: "DRN-07", battery: 55, signal: "4G", strength: 68, location: "Junction 14-B Westfield",   altitude: 122, speed: 31, status: "active",   vehicles: 537, zone: "ZONE-C" },
  { id: "DRN-08", battery: 19, signal: "3G", strength: 34, location: "Underpass Tunnel — Sec 21", altitude: 45,  speed: 6,  status: "warning",  vehicles: 89,  zone: "ZONE-D" },
];

const VIDEO_SRC = "https://www.w3schools.com/html/mov_bbb.mp4";

// ── Icons ─────────────────────────────────────────────────────────────────────
const BatteryIcon = ({ pct }) => {
  const color = pct > 60 ? "#4ade80" : pct > 30 ? "#ff8c00" : "#ff4444";
  return (
    <svg width="20" height="11" viewBox="0 0 20 11" fill="none">
      <rect x="0.5" y="0.5" width="17" height="10" rx="1.5" stroke={color} strokeWidth="1"/>
      <rect x="18" y="3.5" width="2" height="4" rx="0.5" fill={color}/>
      <rect x="1.5" y="1.5" width={`${(pct / 100) * 14}`} height="8" rx="1" fill={color}/>
    </svg>
  );
};

const SignalIcon = ({ strength }) => {
  const color = strength > 80 ? "#4ade80" : strength > 50 ? "#ff8c00" : "#ff4444";
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
      {[0.35, 0.6, 0.85, 1].map((h, i) => (
        <rect key={i} x={i * 4} y={14 - 14 * h} width="3" height={14 * h} rx="0.5"
          fill={i < Math.ceil(strength / 25) ? color : "rgba(255,255,255,0.15)"}/>
      ))}
    </svg>
  );
};

const PlayIcon  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>;
const PauseIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>;
const ExpandIcon   = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,3 21,3 21,9"/><polyline points="9,21 3,21 3,15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>;
const CollapseIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="4,14 10,14 10,20"/><polyline points="20,10 14,10 14,4"/><line x1="10" y1="14" x2="3" y2="21"/><line x1="14" y1="10" x2="21" y2="3"/></svg>;
const MuteIcon   = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>;
const UnmuteIcon = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/><path d="M15.54,8.46a5,5 0 0,1 0,7.07"/><path d="M19.07,4.93a10,10 0 0,1 0,14.14"/></svg>;

// ── CRT Overlay ───────────────────────────────────────────────────────────────
const CRTOverlay = () => (
  <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)",
    }}/>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.7) 100%)",
    }}/>
    {[
      { top: 8,    left: 8,    borderTop: "2px solid rgba(133,57,83,0.55)", borderLeft:   "2px solid rgba(133,57,83,0.55)" },
      { top: 8,    right: 8,   borderTop: "2px solid rgba(133,57,83,0.55)", borderRight:  "2px solid rgba(133,57,83,0.55)" },
      { bottom: 8, left: 8,    borderBottom: "2px solid rgba(133,57,83,0.55)", borderLeft: "2px solid rgba(133,57,83,0.55)" },
      { bottom: 8, right: 8,   borderBottom: "2px solid rgba(133,57,83,0.55)", borderRight:"2px solid rgba(133,57,83,0.55)" },
    ].map((s, i) => <div key={i} className="absolute" style={{ ...s, width: 16, height: 16 }}/>)}
  </div>
);

// ── Live Clock Hook ───────────────────────────────────────────────────────────
function useClock(fmt = "hh:mm:ss") {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setT(`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`);
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  return t;
}

// ── Feed Card ─────────────────────────────────────────────────────────────────
function FeedCard({ drone, onExpand }) {
  const videoRef            = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted,   setMuted]   = useState(true);
  const [hovered, setHovered] = useState(false);
  const [loaded,  setLoaded]  = useState(false);
  const time                  = useClock();

  const battColor = drone.battery > 60 ? "#4ade80" : drone.battery > 30 ? "#ff8c00" : "#ff4444";
  const statColor = drone.status === "warning" ? "#ff4444" : drone.status === "hovering" ? "#ff8c00" : "#4ade80";
  const isWarning = drone.status === "warning";

  const togglePlay = useCallback((e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    playing ? videoRef.current.pause() : videoRef.current.play();
    setPlaying(p => !p);
  }, [playing]);

  const toggleMute = useCallback((e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(m => !m);
  }, [muted]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden", aspectRatio: "16/9",
        background: "#080408",
        border: `1px solid ${isWarning ? "rgba(255,68,68,0.45)" : hovered ? "rgba(133,57,83,0.45)" : "rgba(255,255,255,0.05)"}`,
        boxShadow: isWarning ? "0 0 22px rgba(255,68,68,0.12)" : hovered ? "0 0 28px rgba(133,57,83,0.1)" : "none",
        transition: "border-color .25s, box-shadow .25s",
        fontFamily: "'Courier New', monospace",
        cursor: "default",
      }}
    >
      {/* Video */}
      <video ref={videoRef} src={VIDEO_SRC} autoPlay muted loop playsInline
        onCanPlay={() => setLoaded(true)}
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1,
          filter: isWarning ? "hue-rotate(300deg) saturate(1.4) brightness(0.8)" : "saturate(0.65) brightness(0.8)",
          transition: "filter .4s",
        }}
      />

      {!loaded && (
        <div style={{ position: "absolute", inset: 0, background: "#080408", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#2a1020", fontSize: "9px", letterSpacing: "0.25em" }}>INITIALIZING…</span>
        </div>
      )}

      <CRTOverlay/>

      {/* ── TOP OVERLAY ── */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "10px 12px", zIndex: 5, display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        {/* ID + status */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%", display: "inline-block",
              background: statColor, boxShadow: `0 0 5px ${statColor}`,
              animation: "pdot 1.8s ease-in-out infinite",
            }}/>
            <span style={{ fontSize: 11, fontWeight: "900", letterSpacing: "0.12em", color: "#F3F4F4", textShadow: "0 1px 4px #000" }}>
              {drone.id}
            </span>
          </div>
          <span style={{
            fontSize: 8, letterSpacing: "0.12em", padding: "2px 6px",
            background: isWarning ? "rgba(255,68,68,0.18)" : "rgba(0,0,0,0.6)",
            border: `1px solid ${isWarning ? "rgba(255,68,68,0.35)" : "rgba(255,255,255,0.1)"}`,
            color: isWarning ? "#ff4444" : "#888",
            backdropFilter: "blur(4px)",
          }}>
            {isWarning ? "⚠ LOW BATTERY" : drone.status.toUpperCase()}
          </span>
        </div>

        {/* REC + clock */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "3px 8px", background: "rgba(0,0,0,0.65)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(4px)" }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ff4444", animation: "blnk 1s step-end infinite" }}/>
            <span style={{ fontSize: 8, color: "#ff4444", fontWeight: "bold", letterSpacing: "0.14em" }}>REC</span>
          </div>
          <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>{time}</span>
        </div>
      </div>

      {/* ── BOTTOM OVERLAY ── */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "8px 12px 10px", zIndex: 5 }}>
        {/* Location */}
        <div style={{ marginBottom: 6 }}>
          <span style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em", textShadow: "0 1px 4px #000" }}>
            📍 {drone.location}
          </span>
        </div>

        {/* Stats + controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 4 }}>
            {/* Battery */}
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "3px 7px", background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(4px)" }}>
              <BatteryIcon pct={drone.battery}/>
              <span style={{ fontSize: 8, color: battColor, fontWeight: "bold", letterSpacing: "0.08em" }}>{drone.battery}%</span>
            </div>
            {/* Signal */}
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "3px 7px", background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(4px)" }}>
              <SignalIcon strength={drone.strength}/>
              <span style={{ fontSize: 8, color: "#888", letterSpacing: "0.08em" }}>{drone.signal}</span>
            </div>
            {/* Alt */}
            <div style={{ padding: "3px 7px", background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(4px)" }}>
              <span style={{ fontSize: 8, color: "#666", letterSpacing: "0.08em" }}>{drone.altitude}m AGL</span>
            </div>
          </div>

          {/* Controls */}
          <div style={{
            display: "flex", gap: 3,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(5px)",
            transition: "opacity .25s, transform .25s",
          }}>
            <CtrlBtn onClick={togglePlay} accent>{playing ? <PauseIcon/> : <PlayIcon/>}</CtrlBtn>
            <CtrlBtn onClick={toggleMute}>{muted ? <MuteIcon/> : <UnmuteIcon/>}</CtrlBtn>
            <CtrlBtn onClick={(e) => { e.stopPropagation(); onExpand(); }}><ExpandIcon/></CtrlBtn>
          </div>
        </div>
      </div>

      {/* Vehicles badge (hover) */}
      <div style={{
        position: "absolute", top: "50%", right: 10, transform: "translateY(-50%)", zIndex: 5,
        opacity: hovered ? 1 : 0, transition: "opacity .25s",
        background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)",
        border: "1px solid rgba(133,57,83,0.3)", padding: "7px 10px", textAlign: "center",
      }}>
        <div style={{ fontSize: 15, fontWeight: "900", color: "#F3F4F4", lineHeight: 1 }}>{drone.vehicles}</div>
        <div style={{ fontSize: 7, letterSpacing: "0.15em", color: "#853953", marginTop: 2 }}>VEHICLES</div>
      </div>

      {/* Zone badge */}
      <div style={{
        position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", zIndex: 5,
        opacity: hovered ? 1 : 0, transition: "opacity .25s",
        background: "rgba(133,57,83,0.15)", border: "1px solid rgba(133,57,83,0.3)",
        padding: "2px 8px",
      }}>
        <span style={{ fontSize: 8, color: "#853953", fontWeight: "bold", letterSpacing: "0.15em" }}>{drone.zone}</span>
      </div>
    </div>
  );
}

// Small control button helper
function CtrlBtn({ onClick, children, accent }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center",
        background: h ? (accent ? "#853953" : "rgba(255,255,255,0.18)") : (accent ? "rgba(133,57,83,0.65)" : "rgba(0,0,0,0.6)"),
        border: `1px solid ${accent ? "rgba(133,57,83,0.5)" : "rgba(255,255,255,0.1)"}`,
        color: "#fff", cursor: "pointer", transition: "background .15s",
      }}>
      {children}
    </button>
  );
}

// ── Fullscreen Modal ──────────────────────────────────────────────────────────
function FullscreenModal({ drone, onClose }) {
  const videoRef              = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted,   setMuted]   = useState(true);
  const time                  = useClock();
  const battColor = drone.battery > 60 ? "#4ade80" : drone.battery > 30 ? "#ff8c00" : "#ff4444";

  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    playing ? videoRef.current.pause() : videoRef.current.play();
    setPlaying(p => !p);
  };

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.96)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Courier New', monospace",
    }}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 1300, margin: "0 32px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 8px #4ade80", animation: "pdot 1.5s ease-in-out infinite" }}/>
              <span style={{ fontSize: 16, fontWeight: "900", color: "#F3F4F4", letterSpacing: "-0.5px" }}>{drone.id}</span>
            </div>
            <span style={{ color: "#333" }}>·</span>
            <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em" }}>{drone.location}</span>
            <span style={{ color: "#333" }}>·</span>
            <span style={{ fontSize: 11, color: "#853953", letterSpacing: "0.1em" }}>{drone.zone}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 11, color: "#444", letterSpacing: "0.1em" }}>{time} UTC+5:30</span>
            <button onClick={onClose} style={{
              padding: "8px 16px", fontSize: 10, fontWeight: "bold", letterSpacing: "0.12em",
              background: "transparent", border: "1px solid #2a1a22", color: "#555", cursor: "pointer",
              fontFamily: "'Courier New', monospace", transition: "all .15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#1a0a14"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#555"; }}>
              ESC / CLOSE ✕
            </button>
          </div>
        </div>

        {/* Video */}
        <div style={{ position: "relative", aspectRatio: "16/9", background: "#000", overflow: "hidden" }}>
          <video ref={videoRef} src={VIDEO_SRC} autoPlay muted loop playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.7) brightness(0.85)" }}
          />
          <CRTOverlay/>

          {/* Click-to-toggle */}
          <div onClick={togglePlay} style={{ position: "absolute", inset: 0, zIndex: 6, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {!playing && (
              <div style={{
                width: 80, height: 80, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(133,57,83,0.75)", border: "2px solid rgba(133,57,83,0.6)", backdropFilter: "blur(8px)",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21"/></svg>
              </div>
            )}
          </div>

          {/* REC badge */}
          <div style={{ position: "absolute", top: 16, left: 16, zIndex: 7, display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,68,68,0.3)", backdropFilter: "blur(6px)" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4444", animation: "blnk 1s step-end infinite" }}/>
            <span style={{ fontSize: 10, color: "#ff4444", fontWeight: "bold", letterSpacing: "0.14em" }}>LIVE REC</span>
          </div>

          {/* HUD top-right */}
          <div style={{ position: "absolute", top: 16, right: 16, zIndex: 7, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.07)", padding: "14px 18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px" }}>
              {[
                { l: "ALTITUDE",  v: `${drone.altitude}m`,          c: "#F3F4F4" },
                { l: "SPEED",     v: `${drone.speed} km/h`,         c: "#F3F4F4" },
                { l: "BATTERY",   v: `${drone.battery}%`,           c: battColor },
                { l: "SIGNAL",    v: `${drone.signal} ${drone.strength}%`, c: "#F3F4F4" },
                { l: "VEHICLES",  v: drone.vehicles,                 c: "#853953" },
                { l: "ZONE",      v: drone.zone,                    c: "#853953" },
              ].map(({ l, v, c }) => (
                <div key={l}>
                  <div style={{ fontSize: 8, color: "#444", letterSpacing: "0.15em", marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 13, fontWeight: "900", color: c }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom controls */}
          <div style={{ position: "absolute", bottom: 16, left: 16, right: 16, zIndex: 7, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}>📍 {drone.location}</span>
            <div style={{ display: "flex", gap: 6 }}>
              {[
                { label: playing ? "PAUSE" : "PLAY", icon: playing ? <PauseIcon/> : <PlayIcon/>, fn: togglePlay, accent: true },
                { label: muted ? "UNMUTE" : "MUTE",  icon: muted   ? <MuteIcon/> : <UnmuteIcon/>, fn: () => { if(videoRef.current){videoRef.current.muted=!muted; setMuted(m=>!m);} } },
              ].map(({ label, icon, fn, accent }) => (
                <button key={label} onClick={fn} style={{
                  display: "flex", alignItems: "center", gap: 6, padding: "8px 14px",
                  fontSize: 10, fontWeight: "bold", letterSpacing: "0.12em",
                  background: accent ? "#853953" : "rgba(255,255,255,0.08)",
                  color: accent ? "#fff" : "#aaa",
                  border: `1px solid ${accent ? "rgba(133,57,83,0.5)" : "rgba(255,255,255,0.1)"}`,
                  cursor: "pointer", fontFamily: "'Courier New', monospace",
                }}>
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 1, marginTop: 4, background: "#0a060a" }}>
          {[
            { l: "STATUS",   v: drone.status.toUpperCase(), c: drone.status === "warning" ? "#ff4444" : "#4ade80" },
            { l: "ALTITUDE", v: `${drone.altitude}m`,  c: "#F3F4F4" },
            { l: "SPEED",    v: `${drone.speed} km/h`, c: "#F3F4F4" },
            { l: "BATTERY",  v: `${drone.battery}%`,   c: battColor },
            { l: "VEHICLES", v: drone.vehicles,         c: "#853953" },
            { l: "ZONE",     v: drone.zone,            c: "#853953" },
          ].map(({ l, v, c }) => (
            <div key={l} style={{ background: "rgba(14,8,12,0.95)", border: "1px solid rgba(255,255,255,0.04)", padding: "10px 0", textAlign: "center" }}>
              <div style={{ fontSize: 8, letterSpacing: "0.14em", color: "#333", marginBottom: 5 }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: "900", color: c }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LiveDroneFeedPage() {
  const [fullscreen,  setFullscreen]  = useState(null);
  const [gridCols,    setGridCols]    = useState(4);
  const [filterZone,  setFilterZone]  = useState("all");
  const time = useClock();

  const zones   = ["all", "ZONE-A", "ZONE-B", "ZONE-C", "ZONE-D"];
  const visible = filterZone === "all" ? DRONES : DRONES.filter(d => d.zone === filterZone);
  const active  = DRONES.filter(d => d.status !== "warning").length;
  const warning = DRONES.filter(d => d.status === "warning").length;

  return (
    <div style={{
      background: "#0a060a", minHeight: "100vh",
      fontFamily: "'Courier New', monospace", color: "#F3F4F4",
    }}>
      {/* BG grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `linear-gradient(rgba(133,57,83,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(133,57,83,0.03) 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }}/>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── Header ── */}
        <div style={{ background: "rgba(6,3,6,0.96)", borderBottom: "1px solid rgba(133,57,83,0.13)", backdropFilter: "blur(12px)" }}>
          <div style={{ maxWidth: 1600, margin: "0 auto", padding: "18px 32px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>

              {/* Left: title + pills */}
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <div style={{ width: 3, height: 22, background: "#853953" }}/>
                    <span style={{ fontSize: 10, letterSpacing: "0.18em", color: "#853953" }}>LIVE SURVEILLANCE</span>
                  </div>
                  <h1 style={{ fontSize: 26, fontWeight: "900", letterSpacing: "-1px", color: "#F3F4F4", lineHeight: 1 }}>
                    DRONE FEED <span style={{ color: "#853953" }}>COMMAND</span>
                  </h1>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {[
                    { l: `${active} ACTIVE`,       c: "#4ade80", b: "rgba(74,222,128,0.2)"  },
                    { l: `${warning} WARNING`,      c: "#ff4444", b: "rgba(255,68,68,0.2)"   },
                    { l: `${DRONES.length} DRONES`, c: "#888",    b: "rgba(255,255,255,0.08)" },
                  ].map(({ l, c, b }) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 10px", background: "rgba(255,255,255,0.03)", border: `1px solid ${b}` }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: c }}/>
                      <span style={{ fontSize: 9, color: c, fontWeight: "bold", letterSpacing: "0.12em" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: clock + zones + grid toggle */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 10, color: "#333", letterSpacing: "0.1em" }}>{time} UTC+5:30</span>

                {/* Zone filter */}
                <div style={{ display: "flex", gap: 2 }}>
                  {zones.map(z => (
                    <button key={z} onClick={() => setFilterZone(z)} style={{
                      padding: "5px 10px", fontSize: 9, fontWeight: "bold", letterSpacing: "0.12em", cursor: "pointer",
                      background: filterZone === z ? "#853953" : "rgba(255,255,255,0.04)",
                      color:      filterZone === z ? "#F3F4F4" : "#555",
                      border:     `1px solid ${filterZone === z ? "#853953" : "rgba(255,255,255,0.07)"}`,
                      fontFamily: "'Courier New', monospace", transition: "all .15s",
                    }}>
                      {z === "all" ? "ALL" : z}
                    </button>
                  ))}
                </div>

                {/* Grid cols */}
                <div style={{ display: "flex", gap: 2 }}>
                  {[2, 3, 4].map(n => (
                    <button key={n} onClick={() => setGridCols(n)} style={{
                      width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, fontWeight: "bold", cursor: "pointer",
                      background: gridCols === n ? "#853953" : "rgba(255,255,255,0.04)",
                      color:      gridCols === n ? "#fff" : "#555",
                      border:     `1px solid ${gridCols === n ? "#853953" : "rgba(255,255,255,0.07)"}`,
                      fontFamily: "'Courier New', monospace", transition: "all .15s",
                    }}>{n}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warning banner */}
        {warning > 0 && (
          <div style={{ background: "rgba(255,68,68,0.07)", borderBottom: "1px solid rgba(255,68,68,0.18)" }}>
            <div style={{ maxWidth: 1600, margin: "0 auto", padding: "8px 32px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4444", flexShrink: 0, animation: "blnk .8s step-end infinite" }}/>
              <span style={{ fontSize: 10, color: "#ff4444", fontWeight: "bold", letterSpacing: "0.1em" }}>
                ⚠ ATTENTION — {warning} drone{warning > 1 ? "s" : ""} reporting critical battery. Recommend immediate return-to-base protocol.
              </span>
            </div>
          </div>
        )}

        {/* ── Grid ── */}
        <div style={{ maxWidth: 1600, margin: "0 auto", padding: "20px 32px 48px" }}>
          {visible.length === 0 ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "96px 0", border: "1px solid rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.01)" }}>
              <span style={{ fontSize: 11, color: "#2a1020", letterSpacing: "0.2em" }}>NO FEEDS IN {filterZone}</span>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
              gap: 2,
              transition: "grid-template-columns .3s ease",
            }}>
              {visible.map(drone => (
                <FeedCard key={drone.id} drone={drone} onExpand={() => setFullscreen(drone)}/>
              ))}
            </div>
          )}

          {/* Legend */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            {[
              { c: "#4ade80", l: "Active — In flight, normal operations"     },
              { c: "#ff8c00", l: "Hovering — Stationary surveillance mode"   },
              { c: "#ff4444", l: "Warning — Critical battery or system alert" },
            ].map(({ c, l }) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }}/>
                <span style={{ fontSize: 9, color: "#333", letterSpacing: "0.08em" }}>{l}</span>
              </div>
            ))}
            <span style={{ marginLeft: "auto", fontSize: 9, color: "#1a0814", letterSpacing: "0.1em" }}>
              FEEDS ENCRYPTED · AES-256 · 5G UPLINK
            </span>
          </div>
        </div>
      </div>

      {fullscreen && <FullscreenModal drone={fullscreen} onClose={() => setFullscreen(null)}/>}

      <style>{`
        @keyframes pdot  { 0%,100%{opacity:1;transform:scale(1)}  50%{opacity:.4;transform:scale(.75)} }
        @keyframes blnk  { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}
