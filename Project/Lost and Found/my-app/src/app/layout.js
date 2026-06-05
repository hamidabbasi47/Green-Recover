import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Link from "next/link"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "Green Recover | Lost and Found",
  description: "Reconnecting Lost items with their owners on Campus",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-slate-50">
        <header>
          <nav>
            {/* Group 1: Brand Logo & Title */}
            <Link href="/" className="nav-brand">
              <img src="/iiui.png" alt="iiui-logo" />
              <span id="title">Green-Recover</span>
            </Link>

            {/* Group 2: Center Navigation Links */}
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/rules">Rules</Link>
              <Link href="/help">Help</Link>
              <Link href="/About">AboutUs</Link>
            </div>

            {/* Group 3: Right Authentication Buttons */}
            <div className="nav-actions">
              <Link href="/Signin">
                <button className="hover:cursor-pointer bg-yellow-500">
                  Sign In
                </button>
              </Link>
              <Link href="/Signup">
                <button className="hover:cursor-pointer bg-yellow-500">
                  Sign Up
                </button>
              </Link>
            </div>
          </nav>
        </header>

        <main className="flex-1 p-6">
          {children}
        </main>

        <footer>
          <div>
            &copy; {new Date().getFullYear()} All Rights Reserved
          </div>
        </footer>
      </body>
    </html>
  )
}