export default function CTA() {
  return (
    <section
      style={{
        padding: "80px 24px 100px",
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 28,
          overflow: "hidden",
          padding: "72px 56px",
          textAlign: "center",
          background:
            "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 40%, #EC4899 100%)",
          boxShadow: "0 32px 80px rgba(255,107,107,0.35)",
        }}
      >
        {/* Background Mesh */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)
            `,
            pointerEvents: "none",
          }}
        />

        {/* Glow Circles */}
        <div
          style={{
            position: "absolute",
            top: -60,
            left: -60,
            width: 200,
            height: 200,
            background: "rgba(255,255,255,0.12)",
            borderRadius: "50%",
            filter: "blur(40px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: -40,
            right: -40,
            width: 160,
            height: 160,
            background: "rgba(255,255,255,0.10)",
            borderRadius: "50%",
            filter: "blur(30px)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.35)",
              borderRadius: 999,
              padding: "5px 14px",
              marginBottom: 24,
              backdropFilter: "blur(8px)",
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Get Started Today
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 50px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: 18,
            }}
          >
            Ready to make every meeting multilingual?
          </h2>

          <p
            style={{
              fontSize: 17,
              color: "rgba(255,255,255,0.82)",
              maxWidth: 500,
              margin: "0 auto 36px",
              lineHeight: 1.65,
            }}
          >
            Join thousands of global teams who communicate without language
            barriers using AI-powered translation and live captions.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {/* Start Free Button */}
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 32px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
                background: "#FFFFFF",
                color: "#FF6B6B",
                textDecoration: "none",
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 14px 32px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(0,0,0,0.15)";
              }}
            >
              Start Free
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Talk To Sales Button */}
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 600,
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                textDecoration: "none",
                border: "1.5px solid rgba(255,255,255,0.4)",
                backdropFilter: "blur(8px)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.15)";
              }}
            >
              Talk to Sales
            </a>
          </div>

          <p
            style={{
              marginTop: 20,
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            No credit card required • Free Forever • Cancel Anytime
          </p>
        </div>
      </div>
    </section>
  );
}