import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Link from "next/link"
import { cookies } from "next/headers"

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

export default async function RootLayout({ children }) {
  // ✅ FIX: await cookies() (IMPORTANT)
  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value

  const isLoggedIn = !!token

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-slate-50">

        <header>
          <nav>

            {/* Brand */}
            <Link href="/" className="nav-brand">
              <img src="/iiui.png" alt="iiui-logo" />
              <span id="title">Green-Recover</span>
            </Link>

            {/* Links */}
            <div className="nav-links">
              <Link href="/dashboard">Home</Link>
              <Link href="/rules">Rules</Link>
              <Link href="/help">Help</Link>
              <Link href="/About">AboutUs</Link>
            </div>

            {/* Auth */}
            <div className="nav-actions">

              {!isLoggedIn ? (
                <>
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
                </>
              ) : (
                <form action="/api/logout" method="POST">
                  <button className="hover:cursor-pointer bg-red-500">
                    Logout
                  </button>
                </form>
              )}

            </div>

          </nav>
        </header>

        <main className="flex-1 p-6">{children}</main>

        <footer>
          <div>
            &copy; {new Date().getFullYear()} All Rights Reserved
          </div>
        </footer>

      </body>
    </html>
  )
}