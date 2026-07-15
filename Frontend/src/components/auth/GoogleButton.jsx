import { useNavigate } from "react-router-dom";
import { signInWithGoogle } from "../../services/authService";

export default function GoogleButton() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    const response = await signInWithGoogle();

    if (response.success) {
      console.log("Google Login Successful");
      console.log(response.user);

      navigate("/dashboard");
    } else {
      alert(response.error);
    }
  };

  return (
    <button
      onClick={handleGoogleLogin}
      style={{
        width: "100%",
        marginTop: "15px",
        padding: "14px",
        borderRadius: "12px",
        border: "1px solid #ddd",
        background: "white",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      Continue with Google
    </button>
  );
}