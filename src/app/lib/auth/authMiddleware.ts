// src/lib/auth/authMiddleware.ts
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function authMiddleware(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { message: "Authorization token missing or invalid" },
      { status: 401 }
    );
  }

  const token = authHeader.split(" ")[1];
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    console.error("JWT_SECRET is not defined in environment variables.");
    return NextResponse.json(
      { message: "Server configuration error" },
      { status: 500 }
    );
  }

  try {
    jwt.verify(token, jwtSecret);
    return null;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return NextResponse.json(
        { message: "Authorization token expired" },
        { status: 401 }
      );
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { message: "Invalid authorization token" },
        { status: 401 }
      );
    }
    console.error("Authentication error:", error);
    return NextResponse.json(
      { message: "Authentication failed" },
      { status: 500 }
    );
  }
}

export function generateAuthToken(userId: string): string {
  const jwtSecret = process.env.JWT_SECRET;
  const UserAuth = process.env.USER_AUTH;

  if (userId !== UserAuth) {
    throw new Error("Invalid user.");
  }

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not defined.");
  }
  return jwt.sign({ userId }, jwtSecret, { expiresIn: "1h" });
}
