import React from "react";
import "./Login.css";
// Login.jsx
import { auth, provider, signInWithPopup } from "../firebaseConfig"; 


function LoginPage() {
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Logged in:", user.displayName);
      alert(`Welcome, ${user.displayName}!`);
    } catch (error) {
      console.error(error);
      alert("Google login failed.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h1 className="auth-title">Login</h1>

        <form className="auth-form">
          <input type="text" placeholder="Phone, Email or Username" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="btn-primary">Log In</button>
        </form>

        <div className="divider"><span>OR</span></div>

        <button className="btn-secondary" onClick={handleGoogleLogin}>
          <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" alt="google" />
          Continue with Google
        </button>

        <p className="auth-link">
          Don’t have an account? <a href="/signUp">Sign Up</a>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
