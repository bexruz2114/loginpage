import React from "react";
import "./SignUp.css";
import { auth, provider, signInWithPopup } from "../firebaseConfig";


function SignUp() {
  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      alert(`Account created for ${user.displayName}`);
    } catch (error) {
      console.error(error);
      alert("Google signup failed.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h1 className="auth-title">Sign Up</h1>

        <form className="auth-form">
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Username" required />
          <input type="text" placeholder="Email or Phone Number" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="btn-primary">Sign Up</button>
        </form>

        <div className="divider"><span>OR</span></div>

        <button className="btn-secondary" onClick={handleGoogleSignup}>
          <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" alt="google" />
          Sign up with Google
        </button>

        <p className="auth-link">
          Already have an account? <a href="/login">Log In</a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
