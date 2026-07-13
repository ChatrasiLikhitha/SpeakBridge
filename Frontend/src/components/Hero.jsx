import MeetingIllustration from "./MeetingIllustration";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "80px 24px 60px",
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {/* Background blobs */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -80,
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(255,107,107,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -100,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Left Side */}
        <div>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background:
                "linear-gradient(135deg, rgba(255,107,107,0.1), rgba(236,72,153,0.1))",
              border: "1px solid rgba(255,107,107,0.25)",
              borderRadius: 999,
              padding: "5px 14px",
              marginBottom: 28,
            }}
          >
            <span style={{ fontSize: 14, color: "#FF6B6B" }}>✦</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#FF6B6B",
              }}
            >
              AI-Powered Multilingual Meetings
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(40px,5vw,62px)",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#1F2937",
              marginBottom: 20,
            }}
          >
            Speak Your Language.
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg,#FF6B6B,#FF8E53,#EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Understand Everyone.
            </span>
          </h1>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "#6B7280",
              maxWidth: 470,
              marginBottom: 36,
            }}
          >
            Break language barriers with AI-powered meetings, live captions,
            real-time translation, meeting transcripts, smart scheduling and AI
            meeting summaries.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {/* Get Started */}
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 30px",
                borderRadius: 12,
                background: "linear-gradient(135deg,#FF6B6B,#FF8E53)",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                boxShadow: "0 8px 24px rgba(255,107,107,.4)",
                transition: ".25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 32px rgba(255,107,107,.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(255,107,107,.4)";
              }}
            >
              Get Started Free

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

            {/* Demo */}
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                borderRadius: 12,
                background: "#fff",
                color: "#1F2937",
                textDecoration: "none",
                fontWeight: 600,
                border: "1.5px solid #F3D7D0",
                transition: ".25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#FF6B6B";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#F3D7D0";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span style={{ fontSize: 18 }}>▶</span>
              Watch Demo
            </a>
          </div>

          <p
            style={{
              marginTop: 20,
              fontSize: 13,
              color: "#9CA3AF",
            }}
          >
            No credit card required • Free Forever • Open Source
          </p>
        </div>

        {/* Right Side */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <MeetingIllustration />
        </div>
      </div>

      <style>{`
        @media (max-width:900px){
          section > div{
            grid-template-columns:1fr !important;
          }

          section > div > div:last-child{
            display:none;
          }
        }
      `}</style>
    </section>
  );
}