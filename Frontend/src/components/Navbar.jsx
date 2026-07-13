import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Features", "Solutions", "Pricing", "Contact"];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,247,245,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid #F3D7D0",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "70px",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "34px",
              height: "34px",
              background:
                "linear-gradient(135deg,#FF6B6B,#FF8E53)",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 5px 15px rgba(255,107,107,.35)",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z"
                fill="white"
              />
              <circle cx="9" cy="9" r="2.5" fill="#FF6B6B" />
            </svg>
          </div>

          <span
            style={{
              fontWeight: "700",
              fontSize: "18px",
              color: "#1F2937",
            }}
          >
            MeetBridge{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg,#FF6B6B,#EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav" style={{ display: "flex", gap: "10px" }}>
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: "#6B7280",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,107,107,.08)";
                e.currentTarget.style.color = "#111827";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#6B7280";
              }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <a
            href="#"
            style={{
              textDecoration: "none",
              color: "#6B7280",
              fontWeight: "500",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#111827";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#6B7280";
            }}
          >
            Login
          </a>

          <a
            href="#"
            style={{
              background:
                "linear-gradient(135deg,#FF6B6B,#FF8E53)",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "600",
              boxShadow: "0 5px 15px rgba(255,107,107,.35)",
              transition: ".3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(255,107,107,.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 5px 15px rgba(255,107,107,.35)";
            }}
          >
            Get Started
          </a>

          {/* Mobile Menu */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            padding: "15px 25px",
            background: "#FFF7F5",
            borderTop: "1px solid #F3D7D0",
          }}
        >
          {[...navItems, "Login"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                display: "block",
                padding: "12px 0",
                color: "#374151",
                textDecoration: "none",
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .desktop-nav{
            display:none !important;
          }

          .hamburger{
            display:block !important;
            font-size:26px;
          }
        }
      `}</style>
    </nav>
  );
}