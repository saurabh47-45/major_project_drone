import { Link } from "react-router-dom";

// ── Navbar (as provided) ──────────────────────────────────────────────────────


// ── Stats Bar ─────────────────────────────────────────────────────────────────
const stats = [
  { value: "12", label: "Active Drones" },
  { value: "3,842", label: "Vehicles Tracked" },
  { value: "99.4%", label: "Uptime" },
  { value: "4", label: "Alert Zones" },
];

// ── Features ─────────────────────────────────────────────────────────────────
const features = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="2" y="2" width="32" height="32" rx="4" stroke="#853953" strokeWidth="2"/>
        <circle cx="18" cy="18" r="6" stroke="#853953" strokeWidth="2"/>
        <line x1="18" y1="2" x2="18" y2="10" stroke="#853953" strokeWidth="2"/>
        <line x1="18" y1="26" x2="18" y2="34" stroke="#853953" strokeWidth="2"/>
        <line x1="2" y1="18" x2="10" y2="18" stroke="#853953" strokeWidth="2"/>
        <line x1="26" y1="18" x2="34" y2="18" stroke="#853953" strokeWidth="2"/>
      </svg>
    ),
    title: "Real-Time Aerial Surveillance",
    desc: "Deploy autonomous drone fleets across urban corridors. Each unit streams live HD footage, enabling second-by-second traffic state awareness across your entire monitored area.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <polyline points="2,28 10,16 16,22 24,10 34,18" stroke="#853953" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="16" r="2" fill="#853953"/>
        <circle cx="16" cy="22" r="2" fill="#853953"/>
        <circle cx="24" cy="10" r="2" fill="#853953"/>
      </svg>
    ),
    title: "AI-Powered Traffic Analytics",
    desc: "Machine learning models classify vehicle types, measure density, detect anomalies, and predict congestion patterns before they form — all processed at the edge.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M18 4 L30 10 L30 20 Q30 30 18 34 Q6 30 6 20 L6 10 Z" stroke="#853953" strokeWidth="2" fill="none"/>
        <polyline points="12,18 16,22 24,13" stroke="#853953" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Smart Alert System",
    desc: "Configurable geofence triggers, incident detection, and instant multi-channel notifications ensure traffic management teams respond in under 60 seconds.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="10" width="28" height="20" rx="2" stroke="#853953" strokeWidth="2"/>
        <line x1="4" y1="16" x2="32" y2="16" stroke="#853953" strokeWidth="1.5"/>
        <circle cx="18" cy="6" r="3" stroke="#853953" strokeWidth="2"/>
        <line x1="18" y1="9" x2="18" y2="10" stroke="#853953" strokeWidth="2"/>
        <rect x="8" y="20" width="6" height="5" rx="1" fill="#853953" opacity="0.5"/>
        <rect x="16" y="20" width="4" height="3" rx="1" fill="#853953" opacity="0.5"/>
        <rect x="22" y="20" width="6" height="5" rx="1" fill="#853953" opacity="0.5"/>
      </svg>
    ),
    title: "Unified Command Dashboard",
    desc: "A single pane of glass for your entire traffic monitoring operation — live feeds, drone telemetry, heatmaps, incident logs, and exportable PDF/CSV reports.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M4,18 Q4,8 18,4 Q32,8 32,18 Q32,28 18,34 Q4,28 4,18Z" stroke="#853953" strokeWidth="2" fill="none"/>
        <path d="M10,18 Q10,12 18,10 Q26,12 26,18 Q26,24 18,27 Q10,24 10,18Z" stroke="#853953" strokeWidth="1.5" fill="none" strokeDasharray="3 2"/>
        <circle cx="18" cy="18" r="3" fill="#853953"/>
      </svg>
    ),
    title: "Dynamic Route Mapping",
    desc: "Live GIS-layered traffic maps with drone overlay, incident markers, congestion heat gradients, and rerouting suggestions synced directly from drone telemetry.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="6" y="14" width="24" height="16" rx="2" stroke="#853953" strokeWidth="2"/>
        <path d="M12,14 L12,10 Q12,4 18,4 Q24,4 24,10 L24,14" stroke="#853953" strokeWidth="2" fill="none"/>
        <circle cx="18" cy="22" r="3" stroke="#853953" strokeWidth="2"/>
        <line x1="18" y1="25" x2="18" y2="28" stroke="#853953" strokeWidth="2"/>
      </svg>
    ),
    title: "Secure & Encrypted",
    desc: "End-to-end AES-256 encrypted data pipelines, role-based access controls, and full audit trails. Compliant with government aerial surveillance regulations.",
  },
];

// ── How It Works Steps ────────────────────────────────────────────────────────
const steps = [
  { num: "01", title: "Deploy Drones", desc: "Autonomous units take flight from designated launch pads along pre-programmed flight corridors." },
  { num: "02", title: "Capture & Stream", desc: "HD cameras and LiDAR sensors feed real-time data to ground control over encrypted 5G links." },
  { num: "03", title: "Analyze with AI", desc: "On-board edge AI classifies traffic, detects incidents, and flags anomalies in milliseconds." },
  { num: "04", title: "Command & Report", desc: "Operators act via the unified dashboard; automated reports are dispatched on schedule." },
];

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="pt-14 pb-8 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <circle cx="7" cy="7" r="4" stroke="#853953" strokeWidth="2"/>
                <circle cx="21" cy="7" r="4" stroke="#853953" strokeWidth="2"/>
                <circle cx="7" cy="21" r="4" stroke="#853953" strokeWidth="2"/>
                <circle cx="21" cy="21" r="4" stroke="#853953" strokeWidth="2"/>
                <rect x="11" y="11" width="6" height="6" rx="1" fill="#853953"/>
                <line x1="9" y1="9" x2="11" y2="11" stroke="#853953" strokeWidth="1.5"/>
                <line x1="19" y1="9" x2="17" y2="11" stroke="#853953" strokeWidth="1.5"/>
                <line x1="9" y1="19" x2="11" y2="17" stroke="#853953" strokeWidth="1.5"/>
                <line x1="19" y1="19" x2="17" y2="17" stroke="#853953" strokeWidth="1.5"/>
              </svg>
              <span className="font-bold text-sm tracking-wider" style={{ fontFamily: "'Courier New', monospace" }}>
                DRONE TRAFFIC MONITOR
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#888", fontFamily: "'Courier New', monospace" }}>
              Next-generation aerial intelligence for smarter, safer, and more responsive urban mobility.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-widest mb-4 uppercase" style={{ color: "#853953", fontFamily: "'Courier New', monospace" }}>Platform</h4>
            <ul className="space-y-2 text-xs" style={{ color: "#aaa", fontFamily: "'Courier New', monospace" }}>
              {["Live Drone Feed", "Traffic Map", "Drone Control", "Analytics", "Alerts", "Reports"].map(l => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* System Status */}
          <div>
            <h4 className="text-xs font-bold tracking-widest mb-4 uppercase" style={{ color: "#853953", fontFamily: "'Courier New', monospace" }}>System Status</h4>
            <ul className="space-y-3 text-xs" style={{ fontFamily: "'Courier New', monospace" }}>
              {[
                { label: "Drone Fleet", ok: true },
                { label: "Data Pipeline", ok: true },
                { label: "AI Engine", ok: true },
                { label: "Alert Service", ok: true },
              ].map(({ label, ok }) => (
                <li key={label} className="flex items-center gap-2" style={{ color: "#aaa" }}>
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: ok ? "#4ade80" : "#f87171" }}></span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-widest mb-4 uppercase" style={{ color: "#853953", fontFamily: "'Courier New', monospace" }}>Contact</h4>
            <ul className="space-y-2 text-xs" style={{ color: "#aaa", fontFamily: "'Courier New', monospace" }}>
              <li>ops@dronetrafficmonitor.io</li>
              <li>+1 (800) 555-DRONE</li>
              <li>Command Center, Block 4-B</li>
              <li>Urban Mobility District</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex justify-between items-center text-xs" style={{ borderColor: "#3a3a3a", color: "#555", fontFamily: "'Courier New', monospace" }}>
          <span>© 2025 Drone Traffic Monitor. All rights reserved.</span>
          <span style={{ color: "#853953" }}>● SYSTEM OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ background: "#F3F4F4", color: "#2C2C2C", fontFamily: "'Courier New', monospace" }} className="min-h-screen">
      

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ background: "#2C2C2C", minHeight: "92vh" }}>
        {/* Background grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(133,57,83,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(133,57,83,0.08) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}/>

        {/* Radial glow */}
        <div className="absolute" style={{
          width: "600px", height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(133,57,83,0.18) 0%, transparent 70%)",
          top: "-100px", right: "-100px",
          pointerEvents: "none",
        }}/>

        <div className="relative max-w-7xl mx-auto px-8 flex items-center" style={{ minHeight: "92vh" }}>
          <div className="grid grid-cols-2 gap-16 items-center w-full">
            {/* Left — Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-widest mb-8"
                style={{ background: "rgba(133,57,83,0.15)", border: "1px solid rgba(133,57,83,0.4)", color: "#853953" }}>
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#853953" }}></span>
                LIVE MONITORING ACTIVE
              </div>

              <h1 className="text-6xl font-black leading-none mb-6" style={{ color: "#F3F4F4", letterSpacing: "-2px" }}>
                AERIAL<br />
                <span style={{ color: "#853953" }}>TRAFFIC</span><br />
                INTELLIGENCE
              </h1>

              <p className="text-base leading-relaxed mb-10" style={{ color: "#8a8a8a", maxWidth: "440px" }}>
                Autonomous drone fleets. AI-powered analytics. A unified command center.
                Transform how cities monitor, respond to, and optimize road traffic — in real time.
              </p>

              <div className="flex gap-4">
                <Link to="/live"
                  className="px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:opacity-90"
                  style={{ background: "#853953", color: "#F3F4F4", letterSpacing: "0.1em" }}>
                  VIEW LIVE FEED →
                </Link>
                <Link to="/analytics"
                  className="px-8 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:bg-white hover:text-[#2C2C2C]"
                  style={{ border: "1px solid #444", color: "#aaa", letterSpacing: "0.1em" }}>
                  ANALYTICS
                </Link>
              </div>
            </div>

            {/* Right — Drone Dashboard Visual */}
            <div className="relative flex justify-center items-center">
              <svg viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: "520px" }}>
                {/* Outer scan rings */}
                <circle cx="240" cy="210" r="180" stroke="#853953" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.3"/>
                <circle cx="240" cy="210" r="140" stroke="#853953" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.2"/>
                <circle cx="240" cy="210" r="100" stroke="#853953" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.15"/>

                {/* Grid lines */}
                <line x1="60" y1="210" x2="420" y2="210" stroke="#853953" strokeWidth="0.4" opacity="0.2"/>
                <line x1="240" y1="30" x2="240" y2="390" stroke="#853953" strokeWidth="0.4" opacity="0.2"/>

                {/* Main drone body */}
                <rect x="210" y="180" width="60" height="60" rx="6" fill="#1a1a1a" stroke="#853953" strokeWidth="1.5"/>
                <rect x="220" y="190" width="40" height="40" rx="4" fill="#2C2C2C" stroke="#612D53" strokeWidth="1"/>
                <circle cx="240" cy="210" r="10" fill="#853953" opacity="0.8"/>
                <circle cx="240" cy="210" r="5" fill="#F3F4F4"/>

                {/* Drone arms */}
                <line x1="218" y1="188" x2="164" y2="140" stroke="#853953" strokeWidth="2"/>
                <line x1="262" y1="188" x2="316" y2="140" stroke="#853953" strokeWidth="2"/>
                <line x1="218" y1="232" x2="164" y2="280" stroke="#853953" strokeWidth="2"/>
                <line x1="262" y1="232" x2="316" y2="280" stroke="#853953" strokeWidth="2"/>

                {/* Rotor hubs */}
                {[[164,140],[316,140],[164,280],[316,280]].map(([cx,cy], i) => (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="28" fill="#1a1a1a" stroke="#853953" strokeWidth="1.2"/>
                    <ellipse cx={cx} cy={cy} rx="24" ry="5" fill="none" stroke="#612D53" strokeWidth="1" opacity="0.6" transform={`rotate(${i*45},${cx},${cy})`}/>
                    <circle cx={cx} cy={cy} r="5" fill="#853953"/>
                  </g>
                ))}

                {/* Traffic flow lines */}
                {[
                  { x1:60, y1:160, x2:420, y2:140 },
                  { x1:60, y1:260, x2:420, y2:280 },
                ].map((l, i) => (
                  <line key={i} {...l} stroke="#853953" strokeWidth="0.8" strokeDasharray="6 10" opacity="0.4"/>
                ))}

                {/* Vehicle dots on roads */}
                {[80,130,190,270,340,380].map((x,i) => (
                  <rect key={i} x={x} y={156} width="12" height="6" rx="2" fill="#853953" opacity="0.7"/>
                ))}
                {[100,160,220,300,360].map((x,i) => (
                  <rect key={i} x={x} y={260} width="12" height="6" rx="2" fill="#612D53" opacity="0.7"/>
                ))}

                {/* Corner data readouts */}
                <g>
                  <rect x="16" y="16" width="110" height="56" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
                  <text x="26" y="36" fontSize="8" fill="#853953" fontFamily="'Courier New'">ALTITUDE</text>
                  <text x="26" y="52" fontSize="14" fill="#F3F4F4" fontWeight="bold" fontFamily="'Courier New'">120m</text>
                  <text x="26" y="64" fontSize="7" fill="#555" fontFamily="'Courier New'">AGL</text>
                </g>
                <g>
                  <rect x="354" y="16" width="110" height="56" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
                  <text x="364" y="36" fontSize="8" fill="#853953" fontFamily="'Courier New'">VEHICLES</text>
                  <text x="364" y="52" fontSize="14" fill="#F3F4F4" fontWeight="bold" fontFamily="'Courier New'">3,842</text>
                  <text x="364" y="64" fontSize="7" fill="#555" fontFamily="'Courier New'">TRACKED</text>
                </g>
                <g>
                  <rect x="16" y="348" width="110" height="56" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
                  <text x="26" y="368" fontSize="8" fill="#853953" fontFamily="'Courier New'">BATTERY</text>
                  <text x="26" y="384" fontSize="14" fill="#F3F4F4" fontWeight="bold" fontFamily="'Courier New'">87%</text>
                  <text x="26" y="396" fontSize="7" fill="#555" fontFamily="'Courier New'">NOMINAL</text>
                </g>
                <g>
                  <rect x="354" y="348" width="110" height="56" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
                  <text x="364" y="368" fontSize="8" fill="#853953" fontFamily="'Courier New'">SIGNAL</text>
                  <text x="364" y="384" fontSize="14" fill="#F3F4F4" fontWeight="bold" fontFamily="'Courier New'">5G</text>
                  <text x="364" y="396" fontSize="7" fill="#4ade80" fontFamily="'Courier New'">STRONG</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section style={{ background: "#612D53" }} className="py-0">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4">
            {stats.map(({ value, label }, i) => (
              <div key={i}
                className="py-8 px-10 flex flex-col items-center justify-center text-center"
                style={{ borderRight: i < 3 ? "1px solid rgba(243,244,244,0.1)" : "none" }}>
                <span className="text-4xl font-black mb-1" style={{ color: "#F3F4F4" }}>{value}</span>
                <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(243,244,244,0.5)" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-8" style={{ background: "#F3F4F4" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "#853953" }}>Platform Capabilities</p>
              <h2 className="text-5xl font-black leading-none" style={{ color: "#2C2C2C", letterSpacing: "-1.5px" }}>
                BUILT FOR<br />
                <span style={{ color: "#853953" }}>COMMAND.</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#666", maxWidth: "320px" }}>
              Every feature engineered for the demanding reality of urban traffic management at scale.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-px" style={{ background: "#ddd" }}>
            {features.map(({ icon, title, desc }, i) => (
              <div key={i} className="p-10 group cursor-default transition-all duration-300"
                style={{ background: "#F3F4F4" }}
                onMouseEnter={e => e.currentTarget.style.background = "#2C2C2C"}
                onMouseLeave={e => e.currentTarget.style.background = "#F3F4F4"}>
                <div className="mb-6">{icon}</div>
                <h3 className="text-sm font-bold tracking-wide uppercase mb-3 transition-colors duration-300"
                  style={{ color: "#2C2C2C" }}
                  onMouseEnter={e => e.target.style.color = "#F3F4F4"}
                  onMouseLeave={e => e.target.style.color = "#2C2C2C"}>
                  {title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#666" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 px-8" style={{ background: "#2C2C2C" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "#853953" }}>Operational Workflow</p>
            <h2 className="text-5xl font-black" style={{ color: "#F3F4F4", letterSpacing: "-1.5px" }}>HOW IT WORKS</h2>
          </div>

          <div className="grid grid-cols-4 gap-0 relative">
            {/* Connector line */}
            <div className="absolute top-8 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #853953, #612D53, #853953, transparent)", top: "2.5rem" }}/>

            {steps.map(({ num, title, desc }, i) => (
              <div key={i} className="relative px-8 pt-0">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 relative z-10"
                  style={{ background: "#853953", border: "3px solid #2C2C2C" }}>
                  <span className="text-xs font-black" style={{ color: "#F3F4F4" }}>{num}</span>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: "#F3F4F4" }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#666" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 px-8 relative overflow-hidden" style={{ background: "#853953" }}>
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(243,244,244,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(243,244,244,0.04) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}/>
        <div className="max-w-7xl mx-auto relative flex items-center justify-between">
          <div>
            <h2 className="text-5xl font-black mb-3" style={{ color: "#F3F4F4", letterSpacing: "-1.5px" }}>
              READY TO TAKE<br />
              COMMAND?
            </h2>
            <p className="text-sm" style={{ color: "rgba(243,244,244,0.6)" }}>
              Your drone fleet is standing by. Launch the dashboard to begin monitoring.
            </p>
          </div>
          <div className="flex gap-4">
            <Link to="/live"
              className="px-10 py-5 text-sm font-black tracking-widest uppercase"
              style={{ background: "#F3F4F4", color: "#853953" }}>
              LAUNCH DASHBOARD
            </Link>
            <Link to="/control"
              className="px-10 py-5 text-sm font-black tracking-widest uppercase"
              style={{ border: "2px solid rgba(243,244,244,0.4)", color: "#F3F4F4" }}>
              DRONE CONTROL
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}