import { useEffect, useRef, useState } from "react";

// ── Leaflet CSS injected at runtime ───────────────────────────────────────────
const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_JS  = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
const HEAT_JS     = "https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js";

// ── Mumbai base heatmap points [lat, lng, intensity] ─────────────────────────
const BASE_HEAT_POINTS = [
  [19.0760, 72.8777, 0.95], [19.0820, 72.8820, 0.85], [19.0700, 72.8700, 0.75],
  [19.0900, 72.8650, 0.60], [19.0650, 72.8850, 0.90], [19.1000, 72.8900, 0.50],
  [19.0550, 72.8600, 0.70], [19.0830, 72.8780, 0.88], [19.0730, 72.8750, 0.82],
  [19.0680, 72.8810, 0.65], [19.0950, 72.8720, 0.45], [19.0610, 72.8920, 0.55],
  [19.0780, 72.8840, 0.78], [19.0860, 72.8670, 0.68], [19.0920, 72.8800, 0.58],
  [19.0510, 72.8760, 0.40], [19.0840, 72.8890, 0.72], [19.0660, 72.8740, 0.80],
  [19.1050, 72.8830, 0.35], [19.0590, 72.8680, 0.62], [19.0770, 72.8690, 0.77],
  [19.0890, 72.8950, 0.42], [19.0720, 72.8930, 0.67], [19.0800, 72.8760, 0.91],
  [19.0640, 72.8870, 0.53], [19.0970, 72.8700, 0.48], [19.0750, 72.8800, 0.86],
];

// ── Incident markers ──────────────────────────────────────────────────────────
const MARKERS = [
  { type: "accident",   lat: 19.0820, lng: 72.8820, title: "Multi-Vehicle Collision",      desc: "3 vehicles involved. Lane 2 blocked. Emergency services en route.", time: "09:14", severity: "critical" },
  { type: "accident",   lat: 19.0650, lng: 72.8850, title: "Rear-End Collision",            desc: "Minor collision near flyover. Single lane obstruction.",             time: "10:22", severity: "high"     },
  { type: "congestion", lat: 19.0760, lng: 72.8777, title: "Severe Gridlock — BKC",         desc: "0 km/h avg speed. 2.4km backup. Signal override requested.",         time: "08:55", severity: "critical" },
  { type: "congestion", lat: 19.0900, lng: 72.8650, title: "Heavy Congestion — Andheri",    desc: "94% density. Avg speed 8 km/h. ETA 40 min delay.",                   time: "09:31", severity: "high"     },
  { type: "congestion", lat: 19.0550, lng: 72.8600, title: "Moderate Slowdown — Dadar",     desc: "School zone active. Traffic 22% below normal.",                     time: "09:18", severity: "medium"   },
  { type: "parking",    lat: 19.0830, lng: 72.8780, title: "Illegal Parking — Bandra",      desc: "6 vehicles in bus lane. 3 downstream intersections affected.",       time: "09:25", severity: "high"     },
  { type: "parking",    lat: 19.0700, lng: 72.8700, title: "No-Parking Violation — Worli",  desc: "Heavy truck blocking arterial road. 40% lane width reduction.",      time: "09:01", severity: "medium"   },
  { type: "parking",    lat: 19.1000, lng: 72.8900, title: "Loading Bay Obstruction",       desc: "Passenger vehicle in loading zone. No immediate traffic impact.",    time: "09:44", severity: "low"      },
];

// ── Severity config ───────────────────────────────────────────────────────────
const SEV = {
  critical: { color: "#ff4444", glow: "rgba(255,68,68,0.5)"   },
  high:     { color: "#ff8c00", glow: "rgba(255,140,0,0.5)"   },
  medium:   { color: "#853953", glow: "rgba(133,57,83,0.5)"   },
  low:      { color: "#4ade80", glow: "rgba(74,222,128,0.45)" },
};

// ── Marker SVG icons (data URI) ───────────────────────────────────────────────
function buildIconSVG(type, severity) {
  const c = SEV[severity]?.color || "#853953";
  const shapes = {
    accident:   `<path d="M16 4L4 26h24L16 4Z" stroke="${c}" stroke-width="2" stroke-linejoin="round" fill="rgba(0,0,0,0.7)"/><line x1="16" y1="11" x2="16" y2="18" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="21.5" r="1.8" fill="${c}"/>`,
    congestion: `<rect x="4" y="16" width="5" height="10" rx="1" stroke="${c}" stroke-width="1.8" fill="rgba(0,0,0,0.7)"/><rect x="11" y="11" width="5" height="15" rx="1" stroke="${c}" stroke-width="1.8" fill="rgba(0,0,0,0.7)"/><rect x="18" y="6" width="5" height="20" rx="1" stroke="${c}" stroke-width="1.8" fill="rgba(0,0,0,0.7)"/>`,
    parking:    `<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c}" stroke-width="2" fill="rgba(0,0,0,0.7)"/><path d="M11 9h6a4 4 0 0 1 0 8h-6V9Z" stroke="${c}" stroke-width="2" stroke-linejoin="round" fill="none"/><line x1="11" y1="17" x2="11" y2="23" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${shapes[type]}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ── Randomise heat around base ────────────────────────────────────────────────
function jitterHeat(base) {
  return base.map(([lat, lng, int]) => [
    lat + (Math.random() - 0.5) * 0.006,
    lng + (Math.random() - 0.5) * 0.006,
    Math.min(1, Math.max(0.1, int + (Math.random() - 0.5) * 0.25)),
  ]);
}

// ── Load scripts sequentially ─────────────────────────────────────────────────
function loadScript(src) {
  return new Promise((res, rej) => {
    if (document.querySelector(`script[src="${src}"]`)) { res(); return; }
    const s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
}

function loadCSS(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet"; l.href = href;
  document.head.appendChild(l);
}

// ── Load Leaflet and Heat plugin with proper order ───────────────────────
async function loadLeafletWithHeat() {
  try {
    // Load CSS first
    loadCSS(LEAFLET_CSS);
    
    // Load Leaflet core
    await loadScript(LEAFLET_JS);
    
    // Wait a bit for Leaflet to initialize
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Load heat plugin (now L is available)
    await loadScript(HEAT_JS);
    
    // Wait for heat plugin to initialize
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return true;
  } catch (error) {
    console.error("Failed to load Leaflet:", error);
    return false;
  }
}

// ── Icons (inline SVG components) ────────────────────────────────────────────
const AccidentSVG = ({ c }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L2 20h20L12 3Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round"/>
    <line x1="12" y1="9" x2="12" y2="14" stroke={c} strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="17" r="1.2" fill={c}/>
  </svg>
);
const CongSVG = ({ c }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <rect x="2"  y="14" width="4" height="8" rx="1" stroke={c} strokeWidth="1.6"/>
    <rect x="8"  y="9"  width="4" height="13" rx="1" stroke={c} strokeWidth="1.6"/>
    <rect x="14" y="4"  width="4" height="18" rx="1" stroke={c} strokeWidth="1.6"/>
    <line x1="19" y1="4" x2="22" y2="2" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const ParkSVG = ({ c }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="3" stroke={c} strokeWidth="1.7"/>
    <path d="M9 7h4a3 3 0 0 1 0 6H9V7Z" stroke={c} strokeWidth="1.7" strokeLinejoin="round"/>
    <line x1="9" y1="13" x2="9" y2="17" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function TrafficMap() {
  const mapRef      = useRef(null);   // DOM div
  const mapObj      = useRef(null);   // L.map instance
  const heatLayer   = useRef(null);
  const [ready,     setReady]     = useState(false);
  const [heatData,  setHeatData]  = useState(BASE_HEAT_POINTS);
  const [trafficLvl, setTrafficLvl] = useState(67);
  const [lastUpdate, setLastUpdate] = useState("--:--:--");
  const [pulseZone,  setPulseZone]  = useState("BKC — Andheri Corridor");

  const activeAlerts  = MARKERS.filter(m => m.severity === "critical" || m.severity === "high").length;
  const accidentCount = MARKERS.filter(m => m.type === "accident").length;
  const congCount     = MARKERS.filter(m => m.type === "congestion").length;
  const parkCount     = MARKERS.filter(m => m.type === "parking").length;

  // ── Init map ──
  useEffect(() => {
    (async () => {
      const loaded = await loadLeafletWithHeat();
      if (!loaded) {
        console.error("Failed to load required scripts");
        return;
      }
      
      if (mapObj.current) return;

      const L = window.L;
      if (!L) {
        console.error("Leaflet not available on window");
        return;
      }

      const map = L.map(mapRef.current, {
        center: [19.0760, 72.8777],
        zoom: 13,
        zoomControl: false,
        attributionControl: false,
      });

      // Dark tile layer
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: "© OpenStreetMap © CARTO",
        subdomains: "abcd", maxZoom: 19,
      }).addTo(map);

      // Custom attribution
      L.control.attribution({ prefix: false, position: "bottomleft" })
        .addAttribution('<span style="color:#555;font-size:9px;font-family:\'Courier New\'">© OpenStreetMap · CartoDB Dark · DroneTM</span>')
        .addTo(map);

      // Zoom control — styled
      L.control.zoom({ position: "bottomright" }).addTo(map);

      // ── Heatmap layer ──
      if (L.heatLayer) {
        const heat = L.heatLayer(BASE_HEAT_POINTS, {
          radius: 35, blur: 25, maxZoom: 17,
          max: 1.0,
          gradient: { 0.0: "#00ff44", 0.35: "#aaff00", 0.55: "#ffcc00", 0.75: "#ff6600", 1.0: "#ff0000" },
        }).addTo(map);
        heatLayer.current = heat;
      } else {
        console.error("heatLayer not available");
      }

      // ── Markers ──
      MARKERS.forEach(m => {
        const icon = L.icon({
          iconUrl: buildIconSVG(m.type, m.severity),
          iconSize:   [32, 32],
          iconAnchor: [16, 16],
          popupAnchor:[0, -18],
        });

        const sevCfg = SEV[m.severity];
        const typeLabel = { accident: "ACCIDENT", congestion: "CONGESTION", parking: "ILLEGAL PARKING" }[m.type];

        const popup = L.popup({
          className:   "dtm-popup",
          maxWidth:    280,
          closeButton: true,
        }).setContent(`
          <div style="
            background:#120810;border:1px solid ${sevCfg.color}44;
            font-family:'Courier New',monospace;padding:16px 18px;min-width:230px;
          ">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
              <span style="
                padding:2px 8px;font-size:8px;font-weight:bold;letter-spacing:.12em;
                background:${sevCfg.color}18;color:${sevCfg.color};
                border:1px solid ${sevCfg.color}40;
              ">${m.severity.toUpperCase()}</span>
              <span style="font-size:8px;color:#444;letter-spacing:.1em;">${typeLabel}</span>
            </div>
            <div style="font-size:12px;font-weight:900;color:#F3F4F4;letter-spacing:-.3px;margin-bottom:8px;">${m.title}</div>
            <div style="font-size:10px;color:#777;line-height:1.6;margin-bottom:10px;">${m.desc}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid rgba(255,255,255,.06);">
              <span style="font-size:8px;color:#555;letter-spacing:.08em;">⏱ ${m.time}</span>
              <span style="
                font-size:8px;color:${sevCfg.color};font-weight:bold;letter-spacing:.1em;
                padding:2px 6px;background:${sevCfg.color}14;
              ">● ACTIVE</span>
            </div>
          </div>
        `);

        L.marker([m.lat, m.lng], { icon }).bindPopup(popup).addTo(map);
      });

      mapObj.current = map;
      setReady(true);
    })();

    return () => {
      if (mapObj.current) { mapObj.current.remove(); mapObj.current = null; }
    };
  }, []);

  // ── Real-time heatmap simulation ──
  useEffect(() => {
    if (!ready) return;
    const zones = ["BKC — Andheri Corridor", "Dadar — Parel Junction", "Bandra Flyover", "Worli Sea Link Approach", "Dharavi Crossing"];
    const id = setInterval(() => {
      const newPoints = jitterHeat(BASE_HEAT_POINTS);
      setHeatData(newPoints);
      if (heatLayer.current) heatLayer.current.setLatLngs(newPoints);
      const avg = newPoints.reduce((s, p) => s + p[2], 0) / newPoints.length;
      setTrafficLvl(Math.round(avg * 100));
      const n = new Date();
      setLastUpdate(`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`);
      setPulseZone(zones[Math.floor(Math.random() * zones.length)]);
    }, 4000);
    return () => clearInterval(id);
  }, [ready]);

  const lvlColor = trafficLvl > 80 ? "#ff4444" : trafficLvl > 55 ? "#ff8c00" : trafficLvl > 35 ? "#ffcc00" : "#4ade80";
  const lvlLabel = trafficLvl > 80 ? "CRITICAL" : trafficLvl > 55 ? "HIGH" : trafficLvl > 35 ? "MODERATE" : "FREE FLOW";

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", background: "#0a060a", overflow: "hidden", fontFamily: "'Courier New', monospace" }}>

      {/* ── MAP CONTAINER ── */}
      <div ref={mapRef} style={{ position: "absolute", inset: 0, zIndex: 0 }}/>

      {/* ── LOADING OVERLAY ── */}
      {!ready && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 50,
          background: "#0a060a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16,
        }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="12" cy="12" r="6" stroke="#853953" strokeWidth="2"/>
            <circle cx="36" cy="12" r="6" stroke="#853953" strokeWidth="2"/>
            <circle cx="12" cy="36" r="6" stroke="#853953" strokeWidth="2"/>
            <circle cx="36" cy="36" r="6" stroke="#853953" strokeWidth="2"/>
            <rect x="19" y="19" width="10" height="10" rx="2" fill="#853953"/>
            <line x1="16" y1="16" x2="19" y2="19" stroke="#853953" strokeWidth="1.5"/>
            <line x1="32" y1="16" x2="29" y2="19" stroke="#853953" strokeWidth="1.5"/>
            <line x1="16" y1="32" x2="19" y2="29" stroke="#853953" strokeWidth="1.5"/>
            <line x1="32" y1="32" x2="29" y2="29" stroke="#853953" strokeWidth="1.5"/>
          </svg>
          <span style={{ fontSize: 10, letterSpacing: "0.2em", color: "#853953", animation: "blink 1.2s ease-in-out infinite" }}>
            INITIALIZING MAP ENGINE…
          </span>
        </div>
      )}

      {/* ── TOP LEFT: PAGE TITLE ── */}
      <div style={{
        position: "absolute", top: 20, left: 20, zIndex: 10,
        background: "rgba(8,3,6,0.88)", backdropFilter: "blur(14px)",
        border: "1px solid rgba(133,57,83,0.22)", padding: "14px 20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <div style={{ width: 2, height: 18, background: "#853953" }}/>
          <span style={{ fontSize: 8, letterSpacing: "0.2em", color: "#853953" }}>LIVE MONITORING</span>
        </div>
        <div style={{ fontSize: 18, fontWeight: "900", letterSpacing: "-0.5px", color: "#F3F4F4" }}>
          TRAFFIC <span style={{ color: "#853953" }}>MAP</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px #4ade80", animation: "pdot 1.6s ease-in-out infinite", display: "inline-block" }}/>
          <span style={{ fontSize: 8, color: "#4ade80", fontWeight: "bold", letterSpacing: "0.12em" }}>LIVE · MUMBAI, IN</span>
        </div>
      </div>

      {/* ── TOP RIGHT: STATS PANEL ── */}
      <div style={{
        position: "absolute", top: 20, right: 20, zIndex: 10,
        display: "flex", flexDirection: "column", gap: 8,
        width: 270,
      }}>

        {/* Traffic level */}
        <div style={{
          background: "rgba(8,3,6,0.90)", backdropFilter: "blur(16px)",
          border: `1px solid ${lvlColor}33`, padding: "18px 20px",
          boxShadow: `0 0 24px ${lvlColor}10`,
          transition: "border-color .6s, box-shadow .6s",
        }}>
          <div style={{ display: "flex", alignItems: "center", justify: "space-between", marginBottom: 12 }}>
            <span style={{ fontSize: 8, letterSpacing: "0.18em", color: "#444" }}>TRAFFIC CONGESTION LEVEL</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 42, fontWeight: "900", color: lvlColor, letterSpacing: "-2px", lineHeight: 1, transition: "color .6s" }}>{trafficLvl}%</span>
            <span style={{ fontSize: 10, fontWeight: "bold", letterSpacing: "0.12em", color: lvlColor, marginBottom: 4, padding: "2px 6px", background: `${lvlColor}14`, border: `1px solid ${lvlColor}30`, transition: "all .6s" }}>{lvlLabel}</span>
          </div>
          {/* Progress bar */}
          <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
            <div style={{
              height: "100%", width: `${trafficLvl}%`,
              background: `linear-gradient(90deg, #4ade80, ${lvlColor})`,
              transition: "width .8s ease, background .8s ease",
              borderRadius: 2,
            }}/>
          </div>
          <div style={{ fontSize: 8, color: "#444", letterSpacing: "0.1em" }}>
            UPDATED · {lastUpdate}
          </div>
        </div>

        {/* Alert counts */}
        <div style={{
          background: "rgba(8,3,6,0.88)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.07)", padding: "16px 20px",
        }}>
          <div style={{ fontSize: 8, letterSpacing: "0.18em", color: "#444", marginBottom: 12 }}>ACTIVE INCIDENTS</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: "900", color: "#ff4444", letterSpacing: "-1px" }}>{activeAlerts}</span>
            <div style={{ fontSize: 8, color: "#ff4444", lineHeight: 1.5 }}>HIGH-PRIORITY<br/>ALERTS ACTIVE</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { icon: <AccidentSVG c="#ff4444"/>, label: "Accidents",        count: accidentCount, color: "#ff4444" },
              { icon: <CongSVG     c="#ff8c00"/>, label: "Congestion Zones", count: congCount,     color: "#ff8c00" },
              { icon: <ParkSVG     c="#853953"/>, label: "Parking Violations",count: parkCount,    color: "#853953" },
            ].map(({ icon, label, count, color }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ padding: "3px 4px", background: `${color}12`, border: `1px solid ${color}28` }}>{icon}</div>
                  <span style={{ fontSize: 9, color: "#666", letterSpacing: "0.06em" }}>{label}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: "900", color }}>{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pulse zone */}
        <div style={{
          background: "rgba(133,57,83,0.1)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(133,57,83,0.25)", padding: "12px 16px",
          display: "flex", alignItems: "center", gap: 10,
          transition: "all .6s",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#853953", boxShadow: "0 0 8px #853953", flexShrink: 0, animation: "pdot 1.2s ease-in-out infinite" }}/>
          <div>
            <div style={{ fontSize: 7, letterSpacing: "0.14em", color: "#612D53", marginBottom: 3 }}>PEAK DENSITY ZONE</div>
            <div style={{ fontSize: 9, fontWeight: "bold", color: "#853953", letterSpacing: "0.06em" }}>{pulseZone}</div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM LEGEND ── */}
      <div style={{
        position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
        zIndex: 10, display: "flex", gap: 2,
      }}>
        {/* Heatmap legend */}
        <div style={{
          background: "rgba(8,3,6,0.88)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.07)", padding: "10px 16px",
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontSize: 8, letterSpacing: "0.14em", color: "#444" }}>TRAFFIC DENSITY</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {[
              { c: "#00ff44", l: "LOW"      },
              { c: "#ffcc00", l: "MODERATE" },
              { c: "#ff6600", l: "HIGH"     },
              { c: "#ff0000", l: "CRITICAL" },
            ].map(({ c, l }) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: 1, background: c }}/>
                <span style={{ fontSize: 8, color: "#555", letterSpacing: "0.06em" }}>{l}</span>
              </div>
            ))}
          </div>
          <div style={{ width: 80, height: 6, borderRadius: 3, background: "linear-gradient(90deg, #00ff44, #ffcc00, #ff6600, #ff0000)" }}/>
        </div>

        {/* Marker legend */}
        <div style={{
          background: "rgba(8,3,6,0.88)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.07)", padding: "10px 16px",
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{ fontSize: 8, letterSpacing: "0.14em", color: "#444" }}>MARKERS</span>
          {[
            { icon: <AccidentSVG c="#ff4444"/>, l: "Accident",   c: "#ff4444" },
            { icon: <CongSVG     c="#ff8c00"/>, l: "Congestion", c: "#ff8c00" },
            { icon: <ParkSVG     c="#853953"/>, l: "Parking",    c: "#853953" },
          ].map(({ icon, l, c }) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {icon}
              <span style={{ fontSize: 8, color: c, letterSpacing: "0.06em" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM RIGHT: update pulse ── */}
      <div style={{
        position: "absolute", bottom: 72, right: 20, zIndex: 10,
        background: "rgba(8,3,6,0.85)", backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.06)", padding: "8px 14px",
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", animation: "blink 1.5s step-end infinite" }}/>
        <span style={{ fontSize: 8, color: "#444", letterSpacing: "0.1em" }}>HEATMAP UPDATING · 4s INTERVAL</span>
      </div>

      {/* ── POPUP STYLES (injected globally) ── */}
      <style>{`
        .leaflet-popup-content-wrapper,
        .leaflet-popup-tip { background: transparent !important; box-shadow: none !important; border: none !important; padding: 0 !important; }
        .leaflet-popup-content { margin: 0 !important; }
        .leaflet-container { background: #0a060a; }
        .dtm-popup .leaflet-popup-content-wrapper { border-radius: 0 !important; }
        .leaflet-control-zoom a {
          background: rgba(8,3,6,0.9) !important;
          color: #853953 !important;
          border-color: rgba(133,57,83,0.3) !important;
          font-family: 'Courier New', monospace !important;
        }
        .leaflet-control-zoom a:hover { background: #853953 !important; color: #F3F4F4 !important; }
        .leaflet-control-zoom { border: 1px solid rgba(133,57,83,0.25) !important; border-radius: 0 !important; }
        @keyframes pdot  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}
