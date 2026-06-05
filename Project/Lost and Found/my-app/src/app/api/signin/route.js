import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    // Step 1: Read email and password from the form
    const { email, password } = await request.json();

    // Step 2: Make sure both fields are filled
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // Step 3: Connect to MongoDB
    await connectDB();

    // Step 4: Find the user by email
    const user = await User.findOne({ email });

    // If no user found with this email
    if (!user) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        // Notice: we don't say "email not found" specifically
        // That would let hackers know which emails are registered
        { status: 401 } // 401 means "unauthorized"
      );
    }

    // Step 5: Check if user has verified their email
    if (!user.isVerified) {
      return NextResponse.json(
        { message: "Please verify your email before signing in" },
        { status: 401 }
      );
    }

    // Step 6: Compare the typed password with the hashed password in MongoDB
    // bcrypt.compare does the magic we discussed - tests password against the stored lock
    const passwordMatch = await bcrypt.compare(password, user.password);

    // If password is wrong
    if (!passwordMatch) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Step 7: Password matched! Now create a JWT token
    // This token is proof that the user is logged in
    // It contains the user's id and email, signed with our secret key
    const token = jwt.sign(
      { 
        userId: user._id,  // MongoDB automatically creates _id for every document
        email: user.email 
      },
      process.env.JWT_SECRET, // our secret key from .env.local
      { expiresIn: "7d" }     // token expires in 7 days, user needs to login again after
    );

    // Step 8: Send the token back to the frontend
    const response = NextResponse.json(
      { message: "Sign in successful!", email: user.email },
      { status: 200 }
    );

    // Step 9: Store the token in an HTTP-only cookie
    // HTTP-only means JavaScript cannot access it - protection against hackers
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
    });

    return response;

  } catch (error) {
    console.error("Signin error:", error);
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}