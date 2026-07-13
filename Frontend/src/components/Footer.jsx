const links = {
  Company: ["About", "Careers", "Blog", "Press"],
  Support: ["Help Center", "Documentation", "Status", "Community"],
  Legal: ["Privacy", "Terms", "Cookie Policy", "Security"],
};

export default function Footer() {
  const socialLinks = [
    {
      label: "GitHub",
      href: "#",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #F3D7D0",
        padding: "56px 24px 36px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <h2
              style={{
                fontWeight: 700,
                fontSize: 22,
                color: "#FF6B6B",
                marginBottom: 15,
              }}
            >
              MeetBridge AI
            </h2>

            <p
              style={{
                fontSize: 14,
                color: "#6B7280",
                lineHeight: 1.7,
                maxWidth: 280,
                marginBottom: 20,
              }}
            >
              Breaking language barriers with AI-powered meetings, live
              translation and smart collaboration.
            </p>

            <div style={{ display: "flex", gap: 12 }}>
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    width: 36,
                    height: 36,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 10,
                    background: "#F9FAFB",
                    color: "#6B7280",
                    textDecoration: "none",
                    border: "1px solid #F3D7D0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "rgba(255,107,107,.08)";
                    e.currentTarget.style.color = "#FF6B6B";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#F9FAFB";
                    e.currentTarget.style.color = "#6B7280";
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4
                style={{
                  marginBottom: 15,
                  color: "#1F2937",
                  fontWeight: 700,
                }}
              >
                {title}
              </h4>

              {items.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    display: "block",
                    marginBottom: 10,
                    textDecoration: "none",
                    color: "#6B7280",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#FF6B6B";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6B7280";
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid #F3D7D0",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 15,
          }}
        >
          <p
            style={{
              color: "#9CA3AF",
              fontSize: 13,
            }}
          >
            © 2026 MeetBridge AI. All rights reserved.
          </p>

          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "#9CA3AF",
                  textDecoration: "none",
                  fontSize: 13,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FF6B6B";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#9CA3AF";
                }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          footer > div > div:first-child{
            grid-template-columns:1fr 1fr !important;
          }
        }

        @media(max-width:600px){
          footer > div > div:first-child{
            grid-template-columns:1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}