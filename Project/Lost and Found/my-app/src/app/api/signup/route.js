// Next.js expects us to export a function named POST for POST requests
// This is the standard way API routes work in Next.js App Router
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import bcrypt from "bcryptjs";
import { Resend } from "resend";

// Initialize Resend with our API key from .env.local
const resend = new Resend(process.env.RESEND_API_KEY);

// This function generates a random 6 digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request) {
  try {
    // Step 1: Read the JSON data sent from the signup form
    const { fullName, email, password } = await request.json();

    // Step 2: Validate that all fields are filled
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 } // 400 means "bad request"
      );
    }

    // Step 3: Validate the email domain
    // Only @student.iiu.edu.pk emails are allowed
    if (!email.endsWith("@student.iiu.edu.pk")) {
      return NextResponse.json(
        { message: "Only IIUI student emails are allowed" },
        { status: 400 }
      );
    }

    // Step 4: Connect to MongoDB
    await connectDB();

    // Step 5: Check if this email already exists in the database
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      // Case 1: User exists AND is already verified
      if (existingUser.isVerified) {
        return NextResponse.json(
          { message: "Email already registered. Please sign in." },
          { status: 409 } // 409 means "conflict"
        );
      }

      // Case 2: User exists but never verified OTP
      // We generate a fresh OTP and resend it
      const otp = generateOTP();
      const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // expires in 10 minutes

      // Update the existing unverified user with new OTP
      existingUser.otp = otp;
      existingUser.otpExpiry = otpExpiry;
      await existingUser.save();

      // Send the fresh OTP email
      await resend.emails.send({
        from: "Acme <onboarding@resend.dev>",
        to: "hamidabbasipak47@gmail.com", // whatever email you used for Resend
        subject: "Your Green Recover OTP Code",
        html: `<p>Your new OTP is <strong>${otp}</strong>. It expires in 10 minutes.</p>`,
      });

      return NextResponse.json(
        { message: "A fresh OTP has been sent to your email" },
        { status: 200 }
      );
    }

    // Step 6: Hash the password before saving
    // The number 10 is called "salt rounds" - higher means more secure but slower
    // 10 is the industry standard balance between security and speed
    const hashedPassword = await bcrypt.hash(password, 10);

    // Step 7: Generate OTP and set expiry
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

    // Step 8: Save the new user to MongoDB
    // Notice isVerified is not set here - it defaults to false from our model
    await User.create({
      fullName,
      email,
      password: hashedPassword,
      otp,
      otpExpiry,
    });

    // Step 9: Send OTP email to the user
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Your Green Recover OTP Code",
      html: `
        <h2>Welcome to Green Recover!</h2>
        <p>Your OTP verification code is:</p>
        <h1 style="color: #84cc16; font-size: 36px;">${otp}</h1>
        <p>This code expires in 10 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
    });

    // Step 10: Tell the frontend everything went well
    return NextResponse.json(
      { message: "OTP sent to your email. Please verify." },
      { status: 201 } // 201 means "created"
    );

  } catch (error) {
    // If anything goes wrong unexpectedly, we catch it here
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 } // 500 means "server error"
    );
  }
}