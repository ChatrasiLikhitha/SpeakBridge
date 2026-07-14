export default function Logo() {
  return (
    <div style={{ textAlign: "center", marginBottom: 30 }}>
      <h1
        style={{
          fontSize: "34px",
          fontWeight: "800",
          background:
            "linear-gradient(135deg,#FF6B6B,#FF8E53,#EC4899)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: 0,
        }}
      >
        SpeakBridge
      </h1>

      <p
        style={{
          color: "#6B7280",
          marginTop: 8,
          fontSize: "15px",
        }}
      >
        AI Meeting Translator
      </p>
    </div>
  );
}