// mongoose helps us define the shape of our data
import mongoose from "mongoose";

// A Schema is basically a blueprint - it defines what a User document looks like in MongoDB
// Think of it like designing a form with specific fields
const UserSchema = new mongoose.Schema({
  
  fullName: {
    type: String,       // must be text
    required: true,     // cannot be empty
  },

  email: {
    type: String,
    required: true,
    unique: true,       // no two users can have the same email
  },

  password: {
    type: String,
    required: true,     // this will store the HASHED password, never plain text
  },

  otp: {
    type: String,       // the 6 digit OTP we'll generate and email to the user
    default: null,      // empty by default until we generate one
  },

  otpExpiry: {
    type: Date,         // OTP should expire after 10 minutes for security
    default: null,
  },

  isVerified: {
    type: Boolean,      // has the user verified their email via OTP?
    default: false,     // false by default until OTP is confirmed
  },

}, { timestamps: true }); // automatically adds createdAt and updatedAt fields

// This line prevents mongoose from creating duplicate models
// which can happen in Next.js due to hot reloading during development
export const User = mongoose.models.User || mongoose.model("User", UserSchema);