import React, { useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";

const Login = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!username.trim() || !password.trim()) {
      alert("Please enter both username and password");
      return;
    }

    setIsLoading(true);

    // Frontend-only dummy login: set predictable data and mark logged in
    setTimeout(() => {
      const dummy = {
        token: "dummy-token",
        username: username.trim(),
        id: "1",
      };

      localStorage.setItem("token", dummy.token);
      localStorage.setItem("username", dummy.username);
      localStorage.setItem("userId", dummy.id);

      setIsLoggedIn(true);
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="login-page">
      <div className="login-background"></div>
      <div className="login-container">
        <div className="login-box">
          <div className="logo-section">
            <div className="logo-circle">
              <img src={logo} alt="Librora Logo" className="logo-img" />
            </div>
            <h1 className="logo-title">LIBRORA</h1>
            <p className="subtitle">Smart College Library Management</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
              />
            </div>

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span> LOGGING IN...
                </>
              ) : (
                "LOGIN"
              )}
            </button>
          </form>

          <p className="demo-hint">Demo: Use any username & password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
