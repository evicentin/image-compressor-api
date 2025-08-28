// src/lib/utils/imageProcessor.ts
import sharp from "sharp";

interface ProcessImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: "jpeg" | "png" | "webp" | "tiff";
}

export async function processImage(
  base64Image: string,
  options: ProcessImageOptions = {}
): Promise<string> {
  const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");
  const imageBuffer = Buffer.from(base64Data, "base64");

  let image = sharp(imageBuffer);

  if (options.width || options.height) {
    image = image.resize(options.width, options.height, {
      fit: sharp.fit.inside,
      withoutEnlargement: true,
    });
  }

  switch (options.format) {
    case "jpeg":
      image = image.jpeg({ quality: options.quality || 80 });
      break;
    case "png":
      image = image.png({ quality: options.quality || 80 });
      break;
    case "webp":
      image = image.webp({ quality: options.quality || 80 });
      break;
    case "tiff":
      image = image.tiff({ quality: options.quality || 80 });
      break;
    default:
      image = image.webp({ quality: options.quality || 80 });
      break;
  }

  const processedBuffer = await image.toBuffer();
  const mimeType = `image/${options.format || "webp"}`;
  return `data:${mimeType};base64,${processedBuffer.toString("base64")}`;
}
