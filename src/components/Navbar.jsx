import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/live", label: "Live Drone Feed" },
    { to: "/map", label: "Traffic Map" },
    { to: "/control", label: "Drone Control" },
    { to: "/analytics", label: "Traffic Analytics" },
    { to: "/alerts", label: "Alerts" },
    { to: "/reports", label: "Reports" },
  ];

  return (
    <nav
      style={{ background: "#2C2C2C", fontFamily: "'Courier New', monospace" }}
      className="sticky top-0 z-50 shadow-lg px-8 py-4"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="7"  cy="7"  r="4" stroke="#853953" strokeWidth="2"/>
            <circle cx="21" cy="7"  r="4" stroke="#853953" strokeWidth="2"/>
            <circle cx="7"  cy="21" r="4" stroke="#853953" strokeWidth="2"/>
            <circle cx="21" cy="21" r="4" stroke="#853953" strokeWidth="2"/>
            <rect x="11" y="11" width="6" height="6" rx="1" fill="#853953"/>
            <line x1="9"  y1="9"  x2="11" y2="11" stroke="#853953" strokeWidth="1.5"/>
            <line x1="19" y1="9"  x2="17" y2="11" stroke="#853953" strokeWidth="1.5"/>
            <line x1="9"  y1="19" x2="11" y2="17" stroke="#853953" strokeWidth="1.5"/>
            <line x1="19" y1="19" x2="17" y2="17" stroke="#853953" strokeWidth="1.5"/>
          </svg>
          <div className="flex flex-col leading-tight">
            <span
              className="text-base font-black tracking-widest uppercase"
              style={{ color: "#F3F4F4", letterSpacing: "0.12em" }}
            >
              Drone Traffic
            </span>
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "#853953", letterSpacing: "0.18em" }}
            >
              Monitor
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-1 text-xs">
          {links.map(({ to, label }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="relative px-4 py-2 transition-all duration-200 tracking-wider uppercase"
                style={{
                  color: isActive ? "#F3F4F4" : "#888",
                  background: isActive ? "#853953" : "transparent",
                  fontWeight: isActive ? "700" : "400",
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.color = "#F3F4F4";
                }}
                onMouseLeave={e => {
                  if (!isActive) e.currentTarget.style.color = "#888";
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Live Status Badge */}
        <div
          className="flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase"
          style={{
            border: "1px solid rgba(133,57,83,0.5)",
            color: "#853953",
            background: "rgba(133,57,83,0.08)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "#853953",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          />
          Live
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </nav>
  );
}