import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing Page
import Home from "../pages/Home";

// Authentication Pages
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import EmailVerification from "../pages/EmailVerification";
import ResetPassword from "../pages/ResetPassword";
// Main App Pages
import Dashboard from "../pages/Dashboard";
import MeetingScheduler from "../pages/MeetingScheduler";
import MeetingRoom from "../pages/MeetingRoom";
import Profile from "../pages/Profile";

// Error Page
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/email-verification" element={<EmailVerification />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        {/* Main Application */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scheduler" element={<MeetingScheduler />} />
        <Route path="/meeting/:id" element={<MeetingRoom />} />
        <Route path="/profile" element={<Profile />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;