import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/auth/Logo";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

import {
  validatePassword,
  validateConfirmPassword,
} from "../utils/Validations";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleResetPassword = () => {
    const passwordError = validatePassword(password);
    const confirmPasswordError = validateConfirmPassword(
      password,
      confirmPassword
    );

    setErrors({
      password: passwordError,
      confirmPassword: confirmPasswordError,
    });

    if (passwordError || confirmPasswordError) {
      setSuccessMessage("");
      return;
    }

    // Backend API will be called here later

    setSuccessMessage("Password updated successfully!");

    console.log({
      password,
      confirmPassword,
    });

    // Redirect to Login after 2 seconds
    setTimeout(() => {
      navigate("/login");
    }, 2000);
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
          onClick={() => navigate("/email-verification")}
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
          ← Back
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
          Reset Password
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#6B7280",
            marginTop: "8px",
            marginBottom: "30px",
            fontSize: "15px",
          }}
        >
          Create a new password for your account.
        </p>

        <AuthInput
          label="New Password"
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />

        <AuthButton
          title="Update Password"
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

export default ResetPassword;