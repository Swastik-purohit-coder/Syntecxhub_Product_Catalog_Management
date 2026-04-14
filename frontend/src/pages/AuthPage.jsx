import { useEffect, useMemo, useState } from "react";
import {
  forgotPasswordRequest,
  loginUser,
  registerUser,
  resetPasswordRequest,
} from "../services/api";
import "./AuthPage.css";

const AuthPage = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isRegisterMode = mode === "register";
  const isLoginMode = mode === "login";
  const isForgotMode = mode === "forgot";
  const isResetMode = mode === "reset";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryMode = params.get("mode");
    const queryToken = params.get("token");

    if (queryMode === "reset") {
      setMode("reset");
    }

    if (queryToken) {
      setResetToken(queryToken);
    }
  }, []);

  const title = useMemo(() => {
    if (isRegisterMode) {
      return "Create your account";
    }

    if (isForgotMode) {
      return "Forgot your password?";
    }

    if (isResetMode) {
      return "Reset your password";
    }

    return "Welcome back";
  }, [isForgotMode, isRegisterMode, isResetMode]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage("");
    setError("");
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setIsSubmitting(true);

    try {
      if (isRegisterMode) {
        await registerUser({ name, email, password });
      } else {
        await loginUser({ email, password });
      }

      setMessage(
        isRegisterMode
          ? "Registration successful. Redirecting..."
          : "Login successful. Redirecting..."
      );
      onAuthSuccess?.();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Authentication failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setIsSubmitting(true);

    try {
      const data = await forgotPasswordRequest(email);

      if (data?.resetToken) {
        setResetToken(data.resetToken);
        switchMode("reset");
        setMessage(
          `Reset token generated for development: ${data.resetToken}`
        );
      } else {
        setMessage(data?.message || "Reset instructions sent successfully.");
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Failed to start password reset. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await resetPasswordRequest(resetToken, newPassword);
      setMessage("Password reset successful. Redirecting...");
      onAuthSuccess?.();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Failed to reset password. Please check token and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-switch" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            className={`auth-mode ${isLoginMode ? "is-active" : ""}`}
            onClick={() => switchMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-mode ${isRegisterMode ? "is-active" : ""}`}
            onClick={() => switchMode("register")}
          >
            Register
          </button>
        </div>

        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">
          Use JWT authentication backed by your MongoDB users collection.
        </p>

        {(isLoginMode || isRegisterMode) && (
          <form className="auth-form-page" onSubmit={handleAuthSubmit}>
            {isRegisterMode && (
              <input
                className="auth-input"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                autoComplete="name"
              />
            )}

            <input
              className="auth-input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />

            <div className="password-field">
              <input
                className="auth-input"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                autoComplete={isRegisterMode ? "new-password" : "current-password"}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <button type="submit" className="auth-submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Please wait..."
                : isRegisterMode
                  ? "Create account"
                  : "Sign in"}
            </button>

            {isLoginMode && (
              <button
                type="button"
                className="auth-link-button"
                onClick={() => switchMode("forgot")}
              >
                Forgot password?
              </button>
            )}
          </form>
        )}

        {isForgotMode && (
          <form className="auth-form-page" onSubmit={handleForgotPassword}>
            <input
              className="auth-input"
              type="email"
              placeholder="Your account email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />

            <button type="submit" className="auth-submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : "Generate reset token"}
            </button>

            <button
              type="button"
              className="auth-link-button"
              onClick={() => switchMode("login")}
            >
              Back to login
            </button>
          </form>
        )}

        {isResetMode && (
          <form className="auth-form-page" onSubmit={handleResetPassword}>
            <input
              className="auth-input"
              type="text"
              placeholder="Reset token"
              value={resetToken}
              onChange={(event) => setResetToken(event.target.value)}
              required
            />

            <div className="password-field">
              <input
                className="auth-input"
                type={showResetPassword ? "text" : "password"}
                placeholder="New password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowResetPassword((prev) => !prev)}
                aria-label={showResetPassword ? "Hide new password" : "Show new password"}
              >
                {showResetPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <input
              className="auth-input"
              type={showResetPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />

            <button type="submit" className="auth-submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : "Reset password"}
            </button>

            <button
              type="button"
              className="auth-link-button"
              onClick={() => switchMode("login")}
            >
              Back to login
            </button>
          </form>
        )}

        {message && <p className="auth-feedback auth-success">{message}</p>}
        {error && <p className="auth-feedback auth-error">{error}</p>}
      </section>
    </main>
  );
};

export default AuthPage;
