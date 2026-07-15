import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/auth/Logo";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

import { validateEmail } from "../utils/Validations";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const handleResetPassword = () => {
    const emailError = validateEmail(email);

    setError(emailError);

    if (emailError) {
      setSuccessMessage("");
      return;
    }

    // Backend API will be called here later

    console.log(email);

  navigate("/email-verification");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#FFF7F5",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#FFFFFF",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
          border: "1px solid #F3D7D0",
        }}
      >
        {/* Back Button */}

        <button
          onClick={() => navigate("/login")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "none",
            border: "none",
            color: "#FF6B6B",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            marginBottom: "25px",
          }}
        >
          ← Back to Login
        </button>

        <Logo />

        <h2
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#1F2937",
            fontSize: "30px",
            fontWeight: "700",
          }}
        >
          Forgot Password?
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#6B7280",
            marginTop: "8px",
            marginBottom: "30px",
            fontSize: "15px",
            lineHeight: "24px",
          }}
        >
          Enter your registered email address and we'll send you a password
          reset link.
        </p>

        <AuthInput
          label="Email Address"
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
            setSuccessMessage("");
          }}
          error={error}
        />

        <AuthButton
          title="Send Reset Link"
          onClick={handleResetPassword}
        />

        {successMessage && (
          <p
            style={{
              color: "green",
              textAlign: "center",
              marginTop: "20px",
              fontWeight: "600",
            }}
          >
            {successMessage}
          </p>
        )}

        <p
          style={{
            marginTop: "30px",
            textAlign: "center",
            color: "#6B7280",
          }}
        >
          Remember your password?{" "}
          <Link
            to="/login"
            style={{
              color: "#FF6B6B",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;