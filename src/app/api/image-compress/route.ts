// src/app/api/image-compress/route.ts
import { NextRequest, NextResponse } from "next/server";
import { authMiddleware } from "@/src/app/lib/auth/authMiddleware";
import { processImage } from "@/src/app/lib/utils/imageProcessor";

export async function POST(request: NextRequest) {
  const authResponse = await authMiddleware(request);
  if (authResponse) {
    return authResponse;
  }

  try {
    const { image: base64Image, options } = await request.json();

    if (!base64Image) {
      return NextResponse.json(
        { message: "Image data (base64) is required." },
        { status: 400 }
      );
    }

    if (
      options &&
      (options.width < 1 ||
        options.height < 1 ||
        options.quality < 1 ||
        options.quality > 100)
    ) {
      return NextResponse.json(
        { message: "Invalid image processing options." },
        { status: 400 }
      );
    }

    const processedBase64Image = await processImage(base64Image, options);

    return NextResponse.json({
      message: "Image processed successfully",
      processedImage: processedBase64Image,
    });
  } catch (error) {
    console.error("Error processing image:", error);
    return NextResponse.json(
      { message: "Failed to process image", error: (error as Error).message },
      { status: 500 }
    );
  }
}
