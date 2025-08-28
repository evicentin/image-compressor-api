// src/app/api/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { generateAuthToken } from "@/src/app/lib/auth/authMiddleware";

export async function POST(request: NextRequest) {
  try {
    const { user, password } = await request.json();

    const expectedUser = process.env.USER_AUTH;
    const expectedPassword = process.env.PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!expectedUser || !expectedPassword || !jwtSecret) {
      console.error(
        "Environment variables USER_AUTH, PASSWORD, or JWT_SECRET are not defined."
      );
      return NextResponse.json(
        { message: "Server configuration error" },
        { status: 500 }
      );
    }

    if (user === expectedUser && password === expectedPassword) {
      const token = generateAuthToken(user);
      return NextResponse.json({ message: "Authentication successful", token });
    } else {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Error during authentication:", error);
    return NextResponse.json(
      { message: "Authentication failed", error: (error as Error).message },
      { status: 500 }
    );
  }
}
