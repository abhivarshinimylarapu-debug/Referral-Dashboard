import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const token = Cookies.get("jwt_token");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showError, setShowError] =
    useState(false);

  if (token) {
    return <Navigate to="/dashboard" />;
  }

  const onSubmit = (e) => {
    e.preventDefault();

    if (
      email === "admin@example.com" &&
      password === "admin123"
    ) {
      Cookies.set(
        "jwt_token",
        "referral_dashboard_token",
        {
          expires: 1,
        }
      );

      navigate("/dashboard", {
        replace: true,
      });
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Go Business</h1>

        <p>
          Sign in to open your referral dashboard.
        </p>

        <form onSubmit={onSubmit}>

          <label>Email</label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setShowError(false);
            }}
          />

          <label>Password</label>

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setShowError(false);
            }}
          />

          <div className="show-password">

            <input
              id="showPassword"
              type="checkbox"
              checked={showPassword}
              onChange={() =>
                setShowPassword(
                  !showPassword
                )
              }
            />

            <label htmlFor="showPassword">
              Show Password
            </label>

          </div>

          {showError && (
            <p className="error-msg">
              Invalid email or password
            </p>
          )}

          <button type="submit">
            Sign in
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;