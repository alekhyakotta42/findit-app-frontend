
import { useState } from "react";
import loginPic from "./login-pic.png"; // Image for the Login page
import "./Login.css";

// A simple email check: text, @, text, dot, and text.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLoginSuccess }) {
  // Store what the user types into the login fields.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Track whether the password is shown or hidden.
  const [showPassword, setShowPassword] = useState(false);

  // Store the message shown when login details are wrong.
  const [errorMessage, setErrorMessage] = useState("");

  // Check the login details and continue if they are valid.
  function handleFormSubmit(event) {
    event.preventDefault(); // Stop page refresh

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    // Validate the complete email string with a regular expression
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    // Require at least 6 characters for password
    if (cleanPassword.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    setErrorMessage(""); // Clear old errors

    // Send basic user info back to App
    const userInfo = {
      name: cleanEmail.split("@")[0],
      email: cleanEmail,
    };

    if (onLoginSuccess) {
      onLoginSuccess(userInfo);
    }
  }

  return (
    <section className="login-page">
      {/* Login card */}
      <div className="login-card">
        {/* Top image inside the login card */}
        <img
          src={loginPic}
          alt="People sharing lost and found items in the community"
          className="login-image"
        />

        <h1>FindIt Login</h1>
        <p className="login-subtitle">
          Sign in to report and browse lost &amp; found items.
        </p>

        <form onSubmit={handleFormSubmit} className="login-form" noValidate>
          {/* Email field */}
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={function (event) {
                setEmail(event.target.value);
              }}
            />
          </div>

          {/* Password field */}
          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <div className="password-box">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter at least 6 characters"
                value={password}
                onChange={function (event) {
                  setPassword(event.target.value);
                }}
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={function () {
                  setShowPassword(!showPassword); // Flip between true and false
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Error message */}
          {errorMessage && <p className="login-error">{errorMessage}</p>}

          {/* Submit button */}
          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>
      </div>
    </section>
  );
}

export default Login;