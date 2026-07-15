import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/auth/Logo";
import AuthButton from "../components/auth/AuthButton";

function EmailVerification() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [error, setError] = useState("");

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join("");

    if (code.length !== 6) {
      setError("Please enter the complete verification code.");
      return;
    }

    setError("");

    console.log("OTP :", code);

    // Navigate later to Reset Password page

    navigate("/reset-password");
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
          background: "#fff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 15px 40px rgba(0,0,0,.08)",
          border: "1px solid #F3D7D0",
        }}
      >
        <button
          onClick={() => navigate("/forgot-password")}
          style={{
            border: "none",
            background: "none",
            color: "#FF6B6B",
            cursor: "pointer",
            marginBottom: "20px",
            fontWeight: "600",
          }}
        >
          ← Back
        </button>

        <Logo />

        <h2
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#1F2937",
          }}
        >
          Verify Your Email
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#6B7280",
            marginBottom: "30px",
            lineHeight: "24px",
          }}
        >
          Enter the 6-digit verification code sent to your email.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "25px",
          }}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              style={{
                width: "50px",
                height: "55px",
                textAlign: "center",
                fontSize: "22px",
                borderRadius: "10px",
                border: "1px solid #D1D5DB",
                outline: "none",
              }}
            />
          ))}
        </div>

        {error && (
          <p
            style={{
              color: "red",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {error}
          </p>
        )}

        <AuthButton
          title="Verify"
          onClick={handleVerify}
        />

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#6B7280",
          }}
        >
          Didn't receive the code?
        </p>

        <p
          style={{
            textAlign: "center",
            color: "#FF6B6B",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Resend Code
        </p>

        <p
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >
          <Link
            to="/login"
            style={{
              color: "#FF6B6B",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default EmailVerification;