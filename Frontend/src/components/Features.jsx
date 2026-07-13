const features = [
  {
    icon: "🌐",
    gradient: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
    title: "Live Translation",
    desc: "Real-time speech-to-speech translation powered by AI. Translate conversations instantly with support for 50+ languages.",
    tag: "Real-time",
  },
  {
    icon: "📝",
    gradient: "linear-gradient(135deg, #EC4899, #F43F5E)",
    title: "AI Captions",
    desc: "Generate live captions with high accuracy. Every speaker is identified automatically.",
    tag: "Accessible",
  },
  {
    icon: "📅",
    gradient: "linear-gradient(135deg, #8B5CF6, #6366F1)",
    title: "Meeting Scheduler",
    desc: "Schedule meetings across different time zones and automatically generate meeting links.",
    tag: "Smart",
  },
  {
    icon: "🔍",
    gradient: "linear-gradient(135deg, #06B6D4, #0EA5E9)",
    title: "Auto Language Detection",
    desc: "Detect the spoken language automatically without manual selection.",
    tag: "Automatic",
  },
  {
    icon: "🤖",
    gradient: "linear-gradient(135deg, #10B981, #059669)",
    title: "AI Meeting Summary",
    desc: "Receive meeting summaries, action items, and decisions immediately after the meeting ends.",
    tag: "AI Powered",
  },
  {
    icon: "☁️",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    title: "Cloud Transcript",
    desc: "Store searchable meeting transcripts securely in the cloud.",
    tag: "Secure",
  },
];

export default function Features() {
  return (
    <section
      style={{
        padding: "80px 24px",
        background: "#FFFFFF",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(255,107,107,0.08)",
              border: "1px solid rgba(255,107,107,0.2)",
              borderRadius: "999px",
              padding: "4px 14px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: "600",
                color: "#FF6B6B",
                textTransform: "uppercase",
              }}
            >
              Features
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(30px,4vw,46px)",
              fontWeight: "800",
              color: "#1F2937",
              marginBottom: "16px",
            }}
          >
            Everything your global team needs
          </h2>

          <p
            style={{
              color: "#6B7280",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            One platform for multilingual meetings, live captions, AI summaries,
            scheduling, and collaboration.
          </p>
        </div>

        {/* Cards */}
        <div
          className="features-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width:900px){
          .features-grid{
            grid-template-columns:repeat(2,1fr)!important;
          }
        }

        @media (max-width:600px){
          .features-grid{
            grid-template-columns:1fr!important;
          }
        }
      `}</style>
    </section>
  );
}

function FeatureCard({ feature }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1.5px solid #F3D7D0",
        borderRadius: "20px",
        padding: "28px",
        position: "relative",
        transition: "0.3s",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,107,107,.3)";
        e.currentTarget.style.boxShadow =
          "0 16px 48px rgba(255,107,107,.12)";
        e.currentTarget.style.transform = "translateY(-5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#F3D7D0";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "80px",
          height: "80px",
          background:
            "radial-gradient(circle at 100% 0%, rgba(255,107,107,.08), transparent 70%)",
        }}
      />

      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "14px",
          background: feature.gradient,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          marginBottom: "18px",
        }}
      >
        {feature.icon}
      </div>

      <span
        style={{
          display: "inline-block",
          padding: "4px 10px",
          background: "rgba(255,107,107,.08)",
          borderRadius: "30px",
          color: "#FF6B6B",
          fontSize: "11px",
          fontWeight: "700",
          marginBottom: "12px",
        }}
      >
        {feature.tag}
      </span>

      <h3
        style={{
          fontSize: "18px",
          marginBottom: "10px",
          color: "#1F2937",
        }}
      >
        {feature.title}
      </h3>

      <p
        style={{
          color: "#6B7280",
          lineHeight: "1.7",
          fontSize: "14px",
        }}
      >
        {feature.desc}
      </p>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          color: "#FF6B6B",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Learn More →
      </div>
    </div>
  );
}