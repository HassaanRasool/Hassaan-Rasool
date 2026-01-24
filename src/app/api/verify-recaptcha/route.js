import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { token } = await req.json();

    if (!token) {
      return NextResponse.json({ success: false, error: "Missing token" });
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    const verifyUrl = "https://www.google.com/recaptcha/api/siteverify";

    const response = await fetch(verifyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${secretKey}&response=${token}`,
    });

    const data = await response.json();

    if (!data.success || data.score < 0.5) {
      return NextResponse.json({
        success: false,
        error: "Failed verification",
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({
      success: false,
      error: "Server error",
    });
  }
}
