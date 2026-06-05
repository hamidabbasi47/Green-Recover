// "use client" tells Next.js this component runs in the browser
// By default Next.js runs components on the server
// But we need browser features like useState and form handling
"use client";

import { useState } from "react";
import styles from "./signup.module.css";

export default function Signup() {

  // All our state variables
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);  // controls which step is shown
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // This function runs when user clicks "Let's Connect"
  async function handleSignup() {

    // Basic frontend validation before even hitting the server
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return; // stop here, don't proceed
    }

    setLoading(true);   // disable button to prevent double clicks
    setMessage("");     // clear any old messages

    try {
      // Send a POST request to our signup API route
      // fetch() is the built-in browser function for making HTTP requests
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // tell server we're sending JSON
        },
        body: JSON.stringify({ fullName, email, password }), // convert to JSON format
      });

      // Read the response from the server
      const data = await response.json();

      if (response.ok) {
        // Server returned success - OTP was sent
        setOtpSent(true); // flip to step 2 - show OTP input
        setMessage(data.message);
      } else {
        // Server returned an error
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false); // re-enable button
  }

  // This function runs when user clicks "Verify OTP"
  async function handleVerifyOtp() {
    console.log("Email:", email, "OTP:", otp) // ADD THIS LINE
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }), // send email + otp to verify
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        // Redirect to signin page after successful verification
        // Small delay so user can read the success message
        setTimeout(() => {
          window.location.href = "/Signin";
        }, 2000);
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <div className={styles.maincontainer}>
      <div className={styles.formCard}>

        {/* Step 1: Signup Form - only shown when otpSent is false */}
        {!otpSent && (
          <>
            <h2>Help keep IIUI Connected</h2>

            <p>Full Name</p>
            <input
              type="text"
              placeholder="Abdul Kareem"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)} // update state on every keystroke
            />

            <p>Email</p>
            <input
              type="text"
              placeholder="@student.iiu.edu.pk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <p>Password</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <p>Confirm Password</p>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {/* Show error/success message */}
            {message && <p style={{ color: "red" }}>{message}</p>}

            <button
              onClick={handleSignup}
              disabled={loading} // disable while waiting for server
            >
              {loading ? "Sending OTP..." : "Lets Connected"}
            </button>
          </>
        )}

        {/* Step 2: OTP Form - only shown when otpSent is true */}
        {otpSent && (
          <>
            <h2>Verify Your Email</h2>
            <p>We sent a 6-digit OTP to {email}</p>

            <p>Enter OTP</p>
            <input
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            {/* Show error/success message */}
            {message && <p style={{ color: "#4ade80" }}>{message}</p>}

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

      </div>
    </div>
  );
}