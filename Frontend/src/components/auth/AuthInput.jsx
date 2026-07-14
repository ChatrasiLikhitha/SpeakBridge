import { useState } from "react";

export default function AuthInput({
  label,
  type,
  placeholder,
  value,
  onChange,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div style={{ marginBottom: "20px" }}>
      <label
        style={{
          display: "block",
          marginBottom: "8px",
          fontWeight: "600",
          color: "#374151",
        }}
      >
        {label}
      </label>

      <div style={{ position: "relative" }}>
        <input
          type={
            isPassword
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            width: "100%",
            padding: isPassword
              ? "12px 45px 12px 12px"
              : "12px",
            borderRadius: "10px",
            border: error
              ? "1px solid red"
              : "1px solid #D1D5DB",
            outline: "none",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              top: "50%",
              right: "12px",
              transform: "translateY(-50%)",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            {showPassword ? "👁️" : "🙈" }
          </button>
        )}
      </div>

      {error && (
        <p
          style={{
            color: "red",
            fontSize: "13px",
            marginTop: "5px",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}