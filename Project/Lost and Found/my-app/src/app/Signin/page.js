// We need "use client" because we're using useState and handling form events
"use client";

import { useState } from "react";
import styles from "./signin.module.css";

export default function SignIn() {

  // State variables we discussed
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // This function runs when user clicks "Sign In"
  async function handleSignIn() {
    setLoading(true);
    setMessage("");

    try {
      // Send POST request to our signin API route
      const response = await fetch("/api/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login successful - JWT cookie is automatically saved by the browser
        setMessage("Sign in successful! Redirecting...");
        // Redirect to home page after successful login
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 2000);

      } else {
        // Show error message from server
        setMessage(data.message);
      }
      windows.location.href = "/dashboard";

    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <div className={styles.maincontainer}>
      <div className={styles.formCard}>

        <h2>Green Recover Welcome Back!</h2>

        <p id="email">Email</p>
        <input
          type="text"
          placeholder="@student.iiu.edu.pk"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <p id="password">Password</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Show error or success message */}
        {message && (
          <p style={{ 
            color: message.includes("successful") ? "#4ade80" : "red",
            marginLeft: "20px" 
          }}>
            {message}
          </p>
        )}

        <button
          onClick={handleSignIn}
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

      </div>
    </div>
  );
}