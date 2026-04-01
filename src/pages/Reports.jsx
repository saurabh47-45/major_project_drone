import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";

// ── DUMMY DATA ────────────────────────────────────────────────────────────────
const SUMMARY = [
  { label: "Vehicles Detected",     value: "12,847", sub: "+8.3% vs yesterday",   color: "#853953", icon: "vehicle"  },
  { label: "Violations Detected",   value: "394",    sub: "Across 6 zones",       color: "#ff4444", icon: "violation"},
  { label: "Alerts Dispatched",     value: "218",    sub: "Email + WhatsApp",     color: "#ff8c00", icon: "alert"    },
  { label: "Congestion Level",      value: "67%",    sub: "Peak: 09:00–11:00",    color: "#612D53", icon: "congestion"},
];

const VIOLATIONS = [
  { id: "VIO-001", type: "Signal Jump",       location: "Junction 14-B, Westfield",    time: "09:14:22", vehicle: "MH-12-AB-4421", severity: "critical", drone: "DRN-07" },
  { id: "VIO-002", type: "Over-Speeding",     location: "Highway 7 — Exit 22",         time: "09:21:05", vehicle: "DL-01-CX-9832", severity: "high",     drone: "DRN-02" },
  { id: "VIO-003", type: "Illegal Parking",   location: "Market Street — Block 3",     time: "09:33:47", vehicle: "KA-05-MN-1147", severity: "medium",   drone: "DRN-05" },
  { id: "VIO-004", type: "Signal Jump",       location: "Central Ring — Node 3",       time: "09:41:18", vehicle: "TN-22-ZZ-7703", severity: "critical", drone: "DRN-01" },
  { id: "VIO-005", type: "Wrong-Way Driving", location: "Underpass Tunnel — Sec 21",   time: "09:52:30", vehicle: "MH-04-PQ-5512", severity: "critical", drone: "DRN-08" },
  { id: "VIO-006", type: "Over-Speeding",     location: "Main Artery — Sector 9",      time: "10:03:11", vehicle: "GJ-01-RR-0099", severity: "high",     drone: "DRN-03" },
  { id: "VIO-007", type: "Illegal Parking",   location: "East Avenue — Zone 2",        time: "10:14:59", vehicle: "UP-80-KL-3344", severity: "low",      drone: "DRN-06" },
  { id: "VIO-008", type: "Signal Jump",       location: "Bridge Approach — South",     time: "10:22:07", vehicle: "RJ-14-BD-8821", severity: "high",     drone: "DRN-04" },
  { id: "VIO-009", type: "Over-Speeding",     location: "Airport Link — Terminal 2",   time: "10:31:44", vehicle: "HR-26-AA-2251", severity: "medium",   drone: "DRN-12" },
  { id: "VIO-010", type: "Illegal Parking",   location: "Commercial Zone C — Bay 7",   time: "10:45:02", vehicle: "WB-06-GT-6670", severity: "low",      drone: "DRN-11" },
];

const ALERTS = [
  { id: "ALR-001", channel: "email",    recipient: "traffic.ops@municipalcorp.gov",  subject: "CRITICAL: Wrong-Way Driving — Sec 21",        time: "09:53:01", status: "sent"    },
  { id: "ALR-002", channel: "whatsapp", recipient: "+91 98200 00001 (Patrol Unit 3)", subject: "Signal jump detected — Junction 14-B",        time: "09:14:55", status: "sent"    },
  { id: "ALR-003", channel: "email",    recipient: "control.room@trafficauth.in",     subject: "HIGH: Over-Speeding — Highway 7 Exit 22",     time: "09:22:10", status: "sent"    },
  { id: "ALR-004", channel: "whatsapp", recipient: "+91 98200 00004 (Patrol Unit 7)", subject: "Congestion alert — Central Ring Node 3",      time: "09:41:50", status: "sent"    },
  { id: "ALR-005", channel: "email",    recipient: "alerts@smartcityops.io",          subject: "MEDIUM: Illegal Parking — Market St Blk 3",   time: "09:34:20", status: "sent"    },
  { id: "ALR-006", channel: "whatsapp", recipient: "+91 98200 00002 (Patrol Unit 1)", subject: "Over-speed alert — Main Artery Sector 9",     time: "10:03:45", status: "sent"    },
  { id: "ALR-007", channel: "email",    recipient: "traffic.ops@municipalcorp.gov",   subject: "Signal jump — Bridge Approach South",         time: "10:22:50", status: "pending" },
  { id: "ALR-008", channel: "whatsapp", recipient: "+91 98200 00006 (Patrol Unit 2)", subject: "Speeding — Airport Link Terminal 2",          time: "10:32:10", status: "pending" },
];

const BAR_DATA = [
  { type: "Signal Jump",       count: 147, fill: "#ff4444" },
  { type: "Over-Speeding",     count: 112, fill: "#ff8c00" },
  { type: "Illegal Parking",   count: 98,  fill: "#853953" },
  { type: "Wrong-Way",         count: 37,  fill: "#612D53" },
];

const LINE_DATA = [
  { time: "06:00", density: 18 }, { time: "07:00", density: 34 },
  { time: "08:00", density: 61 }, { time: "09:00", density: 84 },
  { time: "10:00", density: 91 }, { time: "11:00", density: 79 },
  { time: "12:00", density: 65 }, { time: "13:00", density: 58 },
  { time: "14:00", density: 53 }, { time: "15:00", density: 61 },
  { time: "16:00", density: 74 }, { time: "17:00", density: 88 },
  { time: "18:00", density: 95 }, { time: "19:00", density: 72 },
  { time: "20:00", density: 44 },
];

const PIE_DATA = [
  { name: "Free Flow",   value: 21, color: "#4ade80" },
  { name: "Moderate",   value: 34, color: "#ff8c00" },
  { name: "Congested",  value: 29, color: "#ff4444" },
  { name: "Gridlock",   value: 16, color: "#612D53" },
];

const INSIGHTS = [
  { level: "critical", zone: "ZONE-C", text: "Persistent gridlock on Central Ring Road between Node 3 and Node 5. Average vehicle speed below 4 km/h for 38 minutes. Signal override recommended.", time: "10:02" },
  { level: "high",     zone: "ZONE-A", text: "Frequency of signal violations at Junction 14-B is 3.2× the city average. Recommend deploying additional enforcement unit or installing automated barrier.", time: "09:47" },
  { level: "high",     zone: "ZONE-B", text: "Over-speeding incidents on Highway 7 cluster between 09:00–10:30. AI model confidence: 96.4%. Speed camera activation advised.", time: "10:18" },
  { level: "medium",   zone: "ZONE-D", text: "Illegal parking on Market Street is causing cascading delays across 3 downstream intersections. Projected 22-minute delay for westbound traffic.", time: "09:38" },
  { level: "medium",   zone: "ZONE-A", text: "Traffic density approaching Airport Link Road is 41% above the 7-day average. Coordinate with terminal operations for demand management.", time: "10:34" },
  { level: "low",      zone: "ZONE-B", text: "East Avenue parking zone showing minor violations with no downstream impact. Automated penalty notice issued. Monitoring continues.", time: "10:45" },
];

// ── SEVERITY & STATUS CONFIG ─────────────────────────────────────────────────
const SEV = {
  critical: { color: "#ff4444", bg: "rgba(255,68,68,0.1)",   border: "rgba(255,68,68,0.28)",   label: "CRITICAL" },
  high:     { color: "#ff8c00", bg: "rgba(255,140,0,0.1)",   border: "rgba(255,140,0,0.28)",   label: "HIGH"     },
  medium:   { color: "#853953", bg: "rgba(133,57,83,0.12)",  border: "rgba(133,57,83,0.28)",   label: "MEDIUM"   },
  low:      { color: "#4ade80", bg: "rgba(74,222,128,0.09)", border: "rgba(74,222,128,0.25)",  label: "LOW"      },
};

// ── ICONS ─────────────────────────────────────────────────────────────────────
const VehicleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="2" y="10" width="24" height="12" rx="2" stroke="#853953" strokeWidth="1.6"/>
    <path d="M6 10L8 4h12l2 6" stroke="#853953" strokeWidth="1.6" strokeLinejoin="round"/>
    <circle cx="8"  cy="22" r="3" stroke="#853953" strokeWidth="1.6"/>
    <circle cx="20" cy="22" r="3" stroke="#853953" strokeWidth="1.6"/>
    <line x1="12" y1="7" x2="16" y2="7" stroke="#853953" strokeWidth="1.4"/>
  </svg>
);
const ViolationIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M14 3L3 23h22L14 3Z" stroke="#ff4444" strokeWidth="1.7" strokeLinejoin="round"/>
    <line x1="14" y1="10" x2="14" y2="17" stroke="#ff4444" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="14" cy="20" r="1.2" fill="#ff4444"/>
  </svg>
);
const AlertSentIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M4 6h20v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" stroke="#ff8c00" strokeWidth="1.6"/>
    <polyline points="4,6 14,15 24,6" stroke="#ff8c00" strokeWidth="1.6" strokeLinejoin="round"/>
    <polyline points="17,18 20,21 26,14" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CongestionIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="2"  y="18" width="5" height="8" rx="1" stroke="#612D53" strokeWidth="1.6"/>
    <rect x="9"  y="13" width="5" height="13" rx="1" stroke="#612D53" strokeWidth="1.6"/>
    <rect x="16" y="8"  width="5" height="18" rx="1" stroke="#612D53" strokeWidth="1.6"/>
    <polyline points="2,6 10,10 18,4 26,7" stroke="#612D53" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SignalJumpIcon = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.7"/>
    <line x1="12" y1="7"  x2="12" y2="13" stroke={color} strokeWidth="2"   strokeLinecap="round"/>
    <circle cx="12" cy="16" r="1.2" fill={color}/>
  </svg>
);
const SpeedIcon = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M5 12a7 7 0 1 1 14 0" stroke={color} strokeWidth="1.8"/>
    <line x1="12" y1="12" x2="16" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1.5" fill={color}/>
  </svg>
);
const ParkingVioIcon = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.7"/>
    <path d="M9 7h4a3 3 0 0 1 0 6H9V7Z" stroke={color} strokeWidth="1.7" strokeLinejoin="round"/>
    <line x1="9" y1="13" x2="9" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const WrongWayIcon = ({ color }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.7"/>
    <line x1="7" y1="12" x2="17" y2="12" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <polyline points="11,8 7,12 11,16" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>
  </svg>
);
const EmailIcon = ({ color = "#ff8c00" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M4 6h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z" stroke={color} strokeWidth="1.6"/>
    <polyline points="4,6 12,13 20,6" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);
const WhatsAppIcon = ({ color = "#4ade80" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.06L2 22l5.1-1.35A9.96 9.96 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z" stroke={color} strokeWidth="1.6"/>
    <path d="M9 9c.5-1 2-1.5 3-.5l1.5 2-1 1s.5 1.5 2 2.5l1-1 2 1.5c1 1 .5 2.5-.5 3C14 18 8 13 9 9Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
);
const BrainIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 3C8 3 5 6 5 9.5c0 1.5.5 2.8 1.4 3.8C6 14.5 5 16 5 17.5 5 19.4 6.3 21 8 21h8c1.7 0 3-1.6 3-3.5 0-1.5-1-3-1.4-4.2C18.5 12.3 19 11 19 9.5 19 6 16 3 12 3Z" stroke="#853953" strokeWidth="1.6"/>
    <line x1="12" y1="3"  x2="12" y2="8"  stroke="#853953" strokeWidth="1.4"/>
    <line x1="8"  y1="10" x2="16" y2="10" stroke="#853953" strokeWidth="1.4"/>
    <line x1="9"  y1="14" x2="15" y2="14" stroke="#853953" strokeWidth="1.4"/>
  </svg>
);

function getVioIcon(type, color) {
  if (type === "Signal Jump")       return <SignalJumpIcon color={color}/>;
  if (type === "Over-Speeding")     return <SpeedIcon color={color}/>;
  if (type === "Illegal Parking")   return <ParkingVioIcon color={color}/>;
  if (type === "Wrong-Way Driving") return <WrongWayIcon color={color}/>;
  return <SignalJumpIcon color={color}/>;
}

// ── CUSTOM TOOLTIP ────────────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(20,10,16,0.97)", border: "1px solid rgba(133,57,83,0.35)", padding: "10px 14px", fontFamily: "'Courier New', monospace" }}>
      <div style={{ fontSize: 9, color: "#853953", letterSpacing: "0.12em", marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 12, fontWeight: "900", color: p.color || "#F3F4F4" }}>
          {p.value}{p.name === "density" ? "%" : ""}
        </div>
      ))}
    </div>
  );
};

// ── SECTION HEADER ────────────────────────────────────────────────────────────
function SectionHeader({ tag, title, accent }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <p style={{ fontSize: 9, letterSpacing: "0.2em", color: "#853953", marginBottom: 8 }}>{tag}</p>
      <h2 style={{ fontSize: 28, fontWeight: "900", letterSpacing: "-1px", color: "#F3F4F4", lineHeight: 1 }}>
        {title.split(accent)[0]}
        {accent && <span style={{ color: "#853953" }}>{accent}</span>}
        {accent && title.split(accent)[1]}
      </h2>
    </div>
  );
}

// ── SUMMARY CARD ──────────────────────────────────────────────────────────────
function SummaryCard({ item }) {
  const [h, setH] = useState(false);
  const iconMap = { vehicle: <VehicleIcon/>, violation: <ViolationIcon/>, alert: <AlertSentIcon/>, congestion: <CongestionIcon/> };
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: h ? "rgba(28,14,22,0.98)" : "rgba(18,8,14,0.85)",
        border: `1px solid ${h ? item.color + "44" : "rgba(255,255,255,0.07)"}`,
        backdropFilter: "blur(12px)",
        padding: "28px 24px",
        transition: "all .25s",
        transform: h ? "translateY(-3px)" : "translateY(0)",
        boxShadow: h ? `0 12px 40px ${item.color}14` : "none",
        cursor: "default",
        fontFamily: "'Courier New', monospace",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* accent line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${item.color}, ${item.color}00)`, opacity: h ? 1 : 0.4, transition: "opacity .25s" }}/>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ padding: 10, background: `${item.color}14`, border: `1px solid ${item.color}28` }}>
          {iconMap[item.icon]}
        </div>
        <span style={{ fontSize: 8, letterSpacing: "0.12em", color: "#333", paddingTop: 4 }}>LIVE</span>
      </div>
      <div style={{ fontSize: 36, fontWeight: "900", color: "#F3F4F4", letterSpacing: "-1.5px", marginBottom: 4 }}>{item.value}</div>
      <div style={{ fontSize: 9, letterSpacing: "0.1em", color: "#888", marginBottom: 6 }}>{item.label.toUpperCase()}</div>
      <div style={{ fontSize: 9, color: item.color, letterSpacing: "0.08em" }}>{item.sub}</div>
    </div>
  );
}

// ── VIOLATION ROW ─────────────────────────────────────────────────────────────
function ViolationRow({ v, index }) {
  const [h, setH] = useState(false);
  const sev = SEV[v.severity];
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1.5fr 1fr 1fr",
        alignItems: "center", gap: 12,
        padding: "14px 20px",
        background: h ? "rgba(28,14,22,0.9)" : index % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
        borderLeft: `2px solid ${h ? sev.color : "transparent"}`,
        transition: "all .2s",
        fontFamily: "'Courier New', monospace",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ padding: "3px 4px", background: sev.bg, border: `1px solid ${sev.border}` }}>
          {getVioIcon(v.type, sev.color)}
        </span>
        <span style={{ fontSize: 10, fontWeight: "bold", color: "#F3F4F4", letterSpacing: "0.06em" }}>{v.type}</span>
      </div>
      <span style={{ fontSize: 9, color: "#666", letterSpacing: "0.05em" }}>📍 {v.location}</span>
      <span style={{ fontSize: 9, color: "#555", letterSpacing: "0.05em" }}>{v.time}</span>
      <span style={{ fontSize: 9, color: "#853953", fontWeight: "bold", letterSpacing: "0.08em" }}>{v.vehicle}</span>
      <span style={{ fontSize: 7, fontWeight: "bold", letterSpacing: "0.12em", padding: "3px 8px", background: sev.bg, color: sev.color, border: `1px solid ${sev.border}`, whiteSpace: "nowrap" }}>
        {sev.label}
      </span>
      <span style={{ fontSize: 8, color: "#444", letterSpacing: "0.06em" }}>{v.drone}</span>
    </div>
  );
}

// ── ALERT ROW ─────────────────────────────────────────────────────────────────
function AlertRow({ a, index }) {
  const [h, setH] = useState(false);
  const isEmail = a.channel === "email";
  const isSent  = a.status  === "sent";
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "grid", gridTemplateColumns: "28px 1fr 1.4fr 80px 70px",
        alignItems: "center", gap: 16,
        padding: "13px 20px",
        background: h ? "rgba(28,14,22,0.9)" : index % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
        transition: "background .2s",
        fontFamily: "'Courier New', monospace",
        cursor: "default",
      }}
    >
      <div>{isEmail ? <EmailIcon/> : <WhatsAppIcon/>}</div>
      <div>
        <div style={{ fontSize: 9, fontWeight: "bold", color: "#F3F4F4", letterSpacing: "0.06em", marginBottom: 2 }}>{a.subject}</div>
        <div style={{ fontSize: 8, color: "#444", letterSpacing: "0.05em" }}>{a.id}</div>
      </div>
      <span style={{ fontSize: 9, color: "#555", letterSpacing: "0.04em" }}>{a.recipient}</span>
      <span style={{ fontSize: 8, color: "#555" }}>{a.time}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: isSent ? "#4ade80" : "#ff8c00", boxShadow: `0 0 5px ${isSent ? "#4ade80" : "#ff8c00"}` }}/>
        <span style={{ fontSize: 8, fontWeight: "bold", letterSpacing: "0.1em", color: isSent ? "#4ade80" : "#ff8c00" }}>
          {isSent ? "SENT" : "PENDING"}
        </span>
      </div>
    </div>
  );
}

// ── AI INSIGHT CARD ───────────────────────────────────────────────────────────
function InsightCard({ ins }) {
  const [h, setH] = useState(false);
  const sev = SEV[ins.level];
  const spinnerDots = [0, 60, 120, 180, 240, 300];
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: h ? "rgba(28,14,22,0.98)" : "rgba(14,7,11,0.7)",
        border: `1px solid ${h ? sev.border : "rgba(255,255,255,0.06)"}`,
        backdropFilter: "blur(10px)",
        padding: "20px 22px",
        transition: "all .25s",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        boxShadow: h ? `0 8px 32px ${sev.color}12` : "none",
        cursor: "default",
        fontFamily: "'Courier New', monospace",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${sev.color}44, transparent)`, opacity: h ? 1 : 0.5, transition: "opacity .25s" }}/>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ padding: "6px", background: "rgba(133,57,83,0.12)", border: "1px solid rgba(133,57,83,0.2)" }}>
            <BrainIcon/>
          </div>
          <div>
            <div style={{ fontSize: 8, letterSpacing: "0.15em", color: "#853953", marginBottom: 2 }}>AI INSIGHT</div>
            <div style={{ fontSize: 7, letterSpacing: "0.12em", padding: "2px 6px", background: sev.bg, color: sev.color, border: `1px solid ${sev.border}`, display: "inline-block" }}>
              {sev.label}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
          <span style={{ fontSize: 8, color: "#853953", fontWeight: "bold", letterSpacing: "0.1em", padding: "2px 7px", background: "rgba(133,57,83,0.1)", border: "1px solid rgba(133,57,83,0.2)" }}>
            {ins.zone}
          </span>
          <span style={{ fontSize: 8, color: "#444", letterSpacing: "0.08em" }}>{ins.time}</span>
        </div>
      </div>
      <p style={{ fontSize: 11, lineHeight: 1.7, color: h ? "#ccc" : "#888", letterSpacing: "0.03em", transition: "color .25s" }}>
        {ins.text}
      </p>
      {/* typing indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 12 }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 4, height: 4, borderRadius: "50%", background: "#853953",
            display: "inline-block",
            animation: `typedot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}/>
        ))}
        <span style={{ fontSize: 8, color: "#444", letterSpacing: "0.1em", marginLeft: 4 }}>ANALYSIS ACTIVE</span>
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function ResultsPage() {
  const [vioFilter, setVioFilter] = useState("all");
  const [alertTab,  setAlertTab]  = useState("all");

  const filteredVio = vioFilter === "all" ? VIOLATIONS : VIOLATIONS.filter(v => v.severity === vioFilter);
  const filteredAlerts = alertTab === "all" ? ALERTS : ALERTS.filter(a => a.channel === alertTab);

  return (
    <div style={{
      background: "#0e070b",
      minHeight: "100vh",
      fontFamily: "'Courier New', monospace",
      color: "#F3F4F4",
    }}>
      {/* BG grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `linear-gradient(rgba(133,57,83,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(133,57,83,0.04) 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }}/>
      {/* Radial glow */}
      <div style={{
        position: "fixed", pointerEvents: "none", zIndex: 0,
        width: 900, height: 900, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(133,57,83,0.07) 0%, transparent 65%)",
        top: -200, right: -200,
      }}/>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── PAGE HEADER ── */}
        <div style={{ background: "rgba(8,3,6,0.96)", borderBottom: "1px solid rgba(133,57,83,0.15)", backdropFilter: "blur(12px)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 40px" }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 3, height: 28, background: "#853953" }}/>
                  <span style={{ fontSize: 9, letterSpacing: "0.2em", color: "#853953" }}>AI ANALYSIS ENGINE — SESSION 2025-07-15</span>
                </div>
                <h1 style={{ fontSize: 48, fontWeight: "900", letterSpacing: "-2px", color: "#F3F4F4", lineHeight: 0.95 }}>
                  TRAFFIC<br/><span style={{ color: "#853953" }}>ANALYSIS</span>
                </h1>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {[
                  { l: "SESSION ACTIVE", c: "#4ade80", b: "rgba(74,222,128,0.2)" },
                  { l: "AI ENGINE LIVE",  c: "#853953", b: "rgba(133,57,83,0.25)" },
                  { l: "394 VIOLATIONS",  c: "#ff4444", b: "rgba(255,68,68,0.2)"  },
                ].map(({ l, c, b }) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "rgba(255,255,255,0.03)", border: `1px solid ${b}` }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: c, boxShadow: `0 0 5px ${c}` }}/>
                    <span style={{ fontSize: 9, color: c, fontWeight: "bold", letterSpacing: "0.12em" }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 40px 80px" }}>

          {/* ═══ SECTION 1: SUMMARY ═══ */}
          <section style={{ marginBottom: 72 }}>
            <SectionHeader tag="01 — OVERVIEW" title="SESSION SUMMARY" accent="SUMMARY"/>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
              {SUMMARY.map((item, i) => <SummaryCard key={i} item={item}/>)}
            </div>
          </section>

          {/* ═══ SECTION 2: VIOLATIONS ═══ */}
          <section style={{ marginBottom: 72 }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
              <SectionHeader tag="02 — ENFORCEMENT" title="VIOLATION DETECTION"/>
              {/* Filter */}
              <div style={{ display: "flex", gap: 2 }}>
                {["all","critical","high","medium","low"].map(f => (
                  <button key={f} onClick={() => setVioFilter(f)} style={{
                    padding: "6px 12px", fontSize: 8, fontWeight: "bold", letterSpacing: "0.12em", cursor: "pointer",
                    background: vioFilter === f ? "#853953" : "rgba(255,255,255,0.04)",
                    color:      vioFilter === f ? "#F3F4F4" : "#555",
                    border:     `1px solid ${vioFilter === f ? "#853953" : "rgba(255,255,255,0.08)"}`,
                    fontFamily: "'Courier New', monospace", transition: "all .15s",
                  }}>{f.toUpperCase()}</button>
                ))}
              </div>
            </div>

            <div style={{ background: "rgba(12,6,10,0.8)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", overflow: "hidden" }}>
              {/* Table header */}
              <div style={{
                display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1.5fr 1fr 1fr",
                gap: 12, padding: "10px 20px",
                background: "rgba(133,57,83,0.08)", borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}>
                {["TYPE", "LOCATION", "TIME", "VEHICLE ID", "SEVERITY", "DRONE"].map(h => (
                  <span key={h} style={{ fontSize: 8, letterSpacing: "0.15em", color: "#444", fontWeight: "bold" }}>{h}</span>
                ))}
              </div>
              {filteredVio.map((v, i) => <ViolationRow key={v.id} v={v} index={i}/>)}
            </div>
          </section>

          {/* ═══ SECTION 3: ALERT LOGS ═══ */}
          <section style={{ marginBottom: 72 }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
              <SectionHeader tag="03 — DISPATCH LOG" title="ALERT SYSTEM"/>
              <div style={{ display: "flex", gap: 2 }}>
                {[
                  { k: "all",       l: "ALL ALERTS" },
                  { k: "email",     l: "EMAIL"      },
                  { k: "whatsapp",  l: "WHATSAPP"   },
                ].map(({ k, l }) => (
                  <button key={k} onClick={() => setAlertTab(k)} style={{
                    padding: "6px 12px", fontSize: 8, fontWeight: "bold", letterSpacing: "0.12em", cursor: "pointer",
                    background: alertTab === k ? "#853953" : "rgba(255,255,255,0.04)",
                    color:      alertTab === k ? "#F3F4F4" : "#555",
                    border:     `1px solid ${alertTab === k ? "#853953" : "rgba(255,255,255,0.08)"}`,
                    fontFamily: "'Courier New', monospace", transition: "all .15s",
                  }}>{l}</button>
                ))}
              </div>
            </div>

            {/* Summary pills */}
            <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              {[
                { l: `${ALERTS.filter(a => a.channel==="email").length} Email Sent`,     c: "#ff8c00" },
                { l: `${ALERTS.filter(a => a.channel==="whatsapp").length} WhatsApp Sent`, c: "#4ade80" },
                { l: `${ALERTS.filter(a => a.status==="pending").length} Pending`,        c: "#ff4444" },
              ].map(({ l, c }) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", background: "rgba(255,255,255,0.03)", border: `1px solid rgba(255,255,255,0.07)` }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: c }}/>
                  <span style={{ fontSize: 9, color: c, fontWeight: "bold", letterSpacing: "0.1em" }}>{l}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(12,6,10,0.8)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", overflow: "hidden" }}>
              <div style={{
                display: "grid", gridTemplateColumns: "28px 1fr 1.4fr 80px 70px",
                gap: 16, padding: "10px 20px",
                background: "rgba(133,57,83,0.08)", borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}>
                {["CH", "SUBJECT", "RECIPIENT", "TIME", "STATUS"].map(h => (
                  <span key={h} style={{ fontSize: 8, letterSpacing: "0.15em", color: "#444", fontWeight: "bold" }}>{h}</span>
                ))}
              </div>
              {filteredAlerts.map((a, i) => <AlertRow key={a.id} a={a} index={i}/>)}
            </div>
          </section>

          {/* ═══ SECTION 4: CHARTS ═══ */}
          <section style={{ marginBottom: 72 }}>
            <SectionHeader tag="04 — VISUAL ANALYTICS" title="TRAFFIC ANALYTICS"/>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 420px", gap: 2 }}>

              {/* Bar chart */}
              <div style={{ background: "rgba(12,6,10,0.85)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", padding: "28px 24px" }}>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 8, letterSpacing: "0.15em", color: "#853953", marginBottom: 6 }}>VIOLATIONS BY TYPE</p>
                  <p style={{ fontSize: 11, fontWeight: "900", color: "#F3F4F4", letterSpacing: "-0.5px" }}>BREACH DISTRIBUTION</p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={BAR_DATA} barSize={32}>
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
                    <XAxis dataKey="type" tick={{ fill: "#444", fontSize: 8, fontFamily: "'Courier New'" }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fill: "#444", fontSize: 8, fontFamily: "'Courier New'" }} axisLine={false} tickLine={false}/>
                    <Tooltip content={<ChartTooltip/>}/>
                    <Bar dataKey="count" radius={[2,2,0,0]}>
                      {BAR_DATA.map((entry, i) => <Cell key={i} fill={entry.fill}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Line chart */}
              <div style={{ background: "rgba(12,6,10,0.85)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", padding: "28px 24px" }}>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 8, letterSpacing: "0.15em", color: "#853953", marginBottom: 6 }}>TRAFFIC DENSITY — TODAY</p>
                  <p style={{ fontSize: 11, fontWeight: "900", color: "#F3F4F4", letterSpacing: "-0.5px" }}>DENSITY OVER TIME</p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={LINE_DATA}>
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
                    <XAxis dataKey="time" tick={{ fill: "#444", fontSize: 8, fontFamily: "'Courier New'" }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fill: "#444", fontSize: 8, fontFamily: "'Courier New'" }} axisLine={false} tickLine={false} domain={[0,100]}/>
                    <Tooltip content={<ChartTooltip/>}/>
                    <Line type="monotone" dataKey="density" stroke="#853953" strokeWidth={2} dot={{ r: 3, fill: "#853953", strokeWidth: 0 }} activeDot={{ r: 5, fill: "#F3F4F4" }}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Pie chart */}
              <div style={{ background: "rgba(12,6,10,0.85)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", padding: "28px 24px" }}>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 8, letterSpacing: "0.15em", color: "#853953", marginBottom: 6 }}>CONDITION BREAKDOWN</p>
                  <p style={{ fontSize: 11, fontWeight: "900", color: "#F3F4F4", letterSpacing: "-0.5px" }}>TRAFFIC CONDITIONS</p>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={PIE_DATA} cx="50%" cy="50%" outerRadius={72} innerRadius={40} dataKey="value" strokeWidth={0}>
                      {PIE_DATA.map((entry, i) => <Cell key={i} fill={entry.color}/>)}
                    </Pie>
                    <Tooltip content={<ChartTooltip/>}/>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", marginTop: 12 }}>
                  {PIE_DATA.map(d => (
                    <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 1, background: d.color, flexShrink: 0 }}/>
                      <span style={{ fontSize: 9, color: "#666", letterSpacing: "0.06em" }}>{d.name}</span>
                      <span style={{ fontSize: 9, fontWeight: "bold", color: d.color, marginLeft: "auto" }}>{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ═══ SECTION 5: AI INSIGHTS ═══ */}
          <section>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
              <SectionHeader tag="05 — MACHINE INTELLIGENCE" title="AI INSIGHTS PANEL"/>
              <div style={{ padding: "6px 14px", background: "rgba(133,57,83,0.1)", border: "1px solid rgba(133,57,83,0.25)" }}>
                <span style={{ fontSize: 8, color: "#853953", fontWeight: "bold", letterSpacing: "0.12em" }}>● AI ENGINE ACTIVE</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
              {INSIGHTS.map((ins, i) => <InsightCard key={i} ins={ins}/>)}
            </div>
          </section>
        </div>
      </div>

      <style>{`
        @keyframes typedot {
          0%,80%,100% { transform: scale(0.6); opacity: 0.3; }
          40%          { transform: scale(1);   opacity: 1;   }
        }
        @keyframes fadein {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}