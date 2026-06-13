import { NextResponse } from "next/server"

export async function POST(request) {
  const response = NextResponse.redirect(new URL("/", request.url))

  // clear cookie
  response.cookies.set("token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/", // important so it fully clears everywhere
  })

  return response
}