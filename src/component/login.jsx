import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login clicked");
  };

  const handleForgot = (e) => {
    e.preventDefault();
    alert("Reset link sent to " + email);
  };

  return (
    <div className="login-container">

      {!showForgot ? (
        <>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>

          <p className="forgot" onClick={() => setShowForgot(true)}>
            Forgot Password?
          </p>
        </>
      ) : (
        <>
          <h2>Forgot Password</h2>

          <form onSubmit={handleForgot}>
            <input
              type="email"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">Send Reset Link</button>
          </form>

          <p className="forgot" onClick={() => setShowForgot(false)}>
            Back to Login
          </p>
        </>
      )}

    </div>
  );
};

export default Login;
