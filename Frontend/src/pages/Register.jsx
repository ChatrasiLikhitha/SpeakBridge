import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateTerms,
} from "../utils/Validations";

import Logo from "../components/auth/Logo";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import GoogleButton from "../components/auth/GoogleButton";

export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: "",
  });

  const handleRegister = () => {
    const nameError = validateName(fullName);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmError = validateConfirmPassword(
      password,
      confirmPassword
    );
    const termsError = validateTerms(acceptTerms);

    setErrors({
      fullName: nameError,
      email: emailError,
      password: passwordError,
      confirmPassword: confirmError,
      acceptTerms: termsError,
    });

    if (
      nameError ||
      emailError ||
      passwordError ||
      confirmError ||
      termsError
    ) {
      return;
    }

    console.log("Registration Successful");

    console.log({
      fullName,
      email,
      password,
    });

    // Later
    // navigate("/email-verification");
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
          borderRadius: "20px",
          padding: "40px",
          border: "1px solid #F3D7D0",
          boxShadow: "0 15px 40px rgba(0,0,0,.08)",
        }}
      >
        {/* Back Button */}

        <button
          onClick={() => navigate("/")}
          style={{
            background: "none",
            border: "none",
            color: "#FF6B6B",
            cursor: "pointer",
            marginBottom: "25px",
            fontWeight: "600",
          }}
        >
          ← Back to Home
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
          Create Account 🚀
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#6B7280",
            marginTop: "8px",
            marginBottom: "30px",
          }}
        >
          Join MeetBridge AI today
        </p>

        <AuthInput
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
        />

        {errors.fullName && (
          <p style={{ color: "red", fontSize: 13 }}>
            {errors.fullName}
          </p>
        )}

        <AuthInput
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        {errors.email && (
          <p style={{ color: "red", fontSize: 13 }}>
            {errors.email}
          </p>
        )}

        <AuthInput
          label="Password"
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        {errors.password && (
          <p style={{ color: "red", fontSize: 13 }}>
            {errors.password}
          </p>
        )}

        <AuthInput
          label="Confirm Password"
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />

        {errors.confirmPassword && (
          <p style={{ color: "red", fontSize: 13 }}>
            {errors.confirmPassword}
          </p>
        )}

        <div style={{ marginTop: "20px" }}>
          <label
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) =>
                setAcceptTerms(e.target.checked)
              }
            />

            I accept Terms & Conditions
          </label>

          {errors.acceptTerms && (
            <p style={{ color: "red", fontSize: 13 }}>
              {errors.acceptTerms}
            </p>
          )}
        </div>

        <div style={{ marginTop: "25px" }}>
          <AuthButton
            title="Create Account"
            onClick={handleRegister}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            margin: "30px 0",
          }}
        >
          <div
            style={{
              flex: 1,
              height: 1,
              background: "#F3D7D0",
            }}
          />

          <span
            style={{
              margin: "0 15px",
              color: "#9CA3AF",
            }}
          >
            OR
          </span>

          <div
            style={{
              flex: 1,
              height: 1,
              background: "#F3D7D0",
            }}
          />
        </div>

        <GoogleButton />

        <p
          style={{
            marginTop: "30px",
            textAlign: "center",
            color: "#6B7280",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#FF6B6B",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}