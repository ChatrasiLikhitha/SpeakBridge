import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {validateEmail, validatePassword} from "../utils/Validations";

import Logo from "../components/auth/Logo";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import GoogleButton from "../components/auth/GoogleButton";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

 const handleLogin = () => {

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  setErrors({
    email: emailError,
    password: passwordError,
  });

  if (emailError || passwordError) {
    return;
  }

  console.log("Login Successful");

  console.log({
    email,
    password,
  });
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
       <button
  onClick={() => navigate("/")}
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
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>

  Back to Home
</button>
        {/* Logo */}
        <Logo />

        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#1F2937",
            fontSize: "30px",
            fontWeight: "700",
          }}
        >
          Welcome Back 👋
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
          Continue your multilingual meetings
        </p>

        {/* Email */}
        <AuthInput
         
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
       />
        

        {/* Password */}
        <AuthInput
         label="Password"
         type="password"
         placeholder="Enter your password"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
         error={errors.password}
        />

        {/* Forgot Password */}
        <div
          style={{
            textAlign: "right",
            marginBottom: "20px",
            marginTop: "-5px",
          }}
        >
          <Link
            to="/forgot-password"
            style={{
              color: "#FF6B6B",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login Button */}
        <AuthButton
          title="Login"
          onClick={handleLogin}
        />

        {/* Divider */}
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
              height: "1px",
              background: "#F3D7D0",
            }}
          />

          <span
            style={{
              margin: "0 15px",
              color: "#9CA3AF",
              fontSize: "14px",
            }}
          >
            OR
          </span>

          <div
            style={{
              flex: 1,
              height: "1px",
              background: "#F3D7D0",
            }}
          />
        </div>

        {/* Google Login */}
        <GoogleButton />

        {/* Register */}
        <p
          style={{
            marginTop: "30px",
            textAlign: "center",
            color: "#6B7280",
            fontSize: "15px",
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#FF6B6B",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;