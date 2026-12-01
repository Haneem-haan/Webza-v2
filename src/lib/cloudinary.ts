import "server-only";

import { v2 as cloudinary } from "cloudinary";

const maxImageSize = 10 * 1024 * 1024;
const allowedImageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function hasValidImageMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }

  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }

  return false;
}

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary environment variables are not configured.");
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
}

export function validateProjectImage(
  file: FormDataEntryValue | null
): file is File {
  return (
    typeof File !== "undefined" &&
    file instanceof File &&
    file.size > 0 &&
    file.size <= maxImageSize &&
    allowedImageTypes.has(file.type)
  );
}

export class InvalidProjectImageError extends Error {
  constructor(message = "Choose a valid JPEG, PNG, or WebP image smaller than 10 MB.") {
    super(message);
    this.name = "InvalidProjectImageError";
  }
}

export async function uploadProjectImage(
  file: File
): Promise<{ url: string; publicId: string }> {
  const buffer = Buffer.from(await file.arrayBuffer());
  if (!hasValidImageMagicBytes(buffer, file.type)) {
    throw new InvalidProjectImageError(
      "The uploaded file contents do not match JPEG, PNG, or WebP."
    );
  }

  const configuredCloudinary = configureCloudinary();

  return new Promise((resolve, reject) => {
    const stream = configuredCloudinary.uploader.upload_stream(
      {
        folder: "webza/projects",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result?.secure_url || !result.public_id) {
          reject(new Error("Cloudinary did not return an uploaded image."));
          return;
        }

        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );

    stream.end(buffer);
  });
}

export async function deleteProjectImage(publicId: string): Promise<void> {
  const result = await configureCloudinary().uploader.destroy(publicId, {
    invalidate: true,
  });

  if (result.result !== "ok" && result.result !== "not found") {
    throw new Error(`Cloudinary image removal failed: ${result.result}`);
  }
}
