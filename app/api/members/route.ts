import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const secret = process.env.GOOGLE_SCRIPT_SECRET;

    if (!scriptUrl || !secret) {
      return NextResponse.json(
        { message: "Server configuration error" },
        { status: 500 },
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        token: secret,
        data,
      }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Submission failed");
    }

    return NextResponse.json({
      success: true,
      message: "Information submitted successfully",
    });
  } catch (error) {
    console.error("Member submission error:", error);

    return NextResponse.json(
      { message: "Unable to submit information." },
      { status: 500 },
    );
  }
}
