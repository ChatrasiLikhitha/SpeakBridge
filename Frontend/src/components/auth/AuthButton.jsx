export default function AuthButton({
  title,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        width: "100%",
        padding: "14px",
        border: "none",
        borderRadius: "12px",
        background:
          "linear-gradient(135deg,#FF6B6B,#FF8E53)",
        color: "white",
        fontWeight: "700",
        cursor: "pointer",
        fontSize: "16px",
      }}
    >
      {title}
    </button>
  );
}