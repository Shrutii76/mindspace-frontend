import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  // GraduationCap,
  // Presentation,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

export default function SignupPage() {
  // const [role, setRole] = useState<"student" | "teacher">("student");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Signup form validated! Account creation is not connected yet.");
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        {/* <div className="auth-switch">
          <Link to="/login" className="auth-switch-item">
            <UserRound size={19} />
            Login
          </Link>

          <Link to="/signup" className="auth-switch-item active">
            <UserRound size={19} />
            Sign Up
          </Link>
        </div> */}

        <div className="auth-heading">
          <h2>Create your account</h2>
          <p>Join Mindspace and start learning with interactive mind maps.</p>
        </div>

        <form className="auth-form auth-form-vertical" onSubmit={handleSubmit}>
          {/* <div className="auth-role-section">
            <label className="auth-label">I am a</label>

            <div className="auth-role-options">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`auth-role-card ${
                  role === "student" ? "selected" : ""
                }`}
              >
                <GraduationCap size={29} />

                <span className="auth-role-content">
                  <strong>Student</strong>
                  <small>Explore, learn and practice</small>
                </span>

                <span className="auth-radio">
                  {role === "student" && <span />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRole("teacher")}
                className={`auth-role-card ${
                  role === "teacher" ? "selected" : ""
                }`}
              >
                <Presentation size={29} />

                <span className="auth-role-content">
                  <strong>Teacher</strong>
                  <small>Create and publish learning material</small>
                </span>

                <span className="auth-radio">
                  {role === "teacher" && <span />}
                </span>
              </button>
            </div>
          </div> */}

          <div className="auth-input-grid">
            <AuthInput
              id="fullName"
              label="Full name"
              placeholder="Enter your full name"
              icon={<UserRound size={20} />}
              autoComplete="name"
              required
            />

            <AuthInput
              id="email"
              label="Email address"
              type="email"
              placeholder="Enter your email"
              icon={<Mail size={20} />}
              autoComplete="email"
              required
            />

            <AuthInput
              id="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              icon={<LockKeyhole size={20} />}
              autoComplete="new-password"
              required
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              }
            />

            <AuthInput
              id="confirmPassword"
              label="Confirm password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              icon={<LockKeyhole size={20} />}
              autoComplete="new-password"
              required
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              }
            />
          </div>

         <button type="submit" className="auth-submit"
            // onClick={() => navigate("/login")}
          >
            Create Account
            <ArrowRight size={19} />
          </button>

          <p className="auth-terms">
            By creating an account, you agree to our{" "}
            <Link to="/terms">Terms of Service</Link> and{" "}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </AuthLayout>
  );
}
