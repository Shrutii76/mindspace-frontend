import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";


import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <div className="auth-card">
        {/* <div className="auth-switch">
          <Link to="/login" className="auth-switch-item active">
            <UserRound size={19} />
            Login
          </Link>

          <Link to="/signup" className="auth-switch-item">
            <UserRound size={19} />
            Sign Up
          </Link>
        </div> */}

        <div className="auth-heading">
          <h2>Welcome back</h2>
          <p>Sign in to continue your learning journey with Mindspace.</p>
        </div>

        <form className="auth-form auth-login-form">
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
            placeholder="Enter your password"
            icon={<LockKeyhole size={20} />}
            autoComplete="current-password"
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

          <div className="auth-login-options">
            <label className="auth-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button
            type="button"
            className="auth-submit"
            onClick={() => navigate("/")}
          >
            Sign In
            <ArrowRight size={19} />
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup">Create an account</Link>
        </div>
      </div>
    </AuthLayout>
  );
}
