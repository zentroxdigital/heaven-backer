import { NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { getCloudinary, getCloudinaryProductFolder } from "@/lib/server/config/cloudinary";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { parseUploadedImages, ParsedFile } from "@/lib/server/utils/parseFormData";
import { checkRateLimit, rateLimitResponse } from "@/lib/server/utils/rateLimit";

interface UploadedImage {
  url: string;
  publicId: string;
}

function uploadImage(file: ParsedFile): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    const stream = getCloudinary().uploader.upload_stream(
      {
        resource_type: "image",
        type: "upload",
        folder: getCloudinaryProductFolder(),
        public_id: randomUUID(),
        overwrite: false,
      },
      (error, result) => {
        if (error) return reject(error);
        if (!result) return reject(new Error("Cloudinary returned no upload result"));
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(file.buffer);
  });
}

async function destroyImage(publicId: string): Promise<void> {
  await getCloudinary().uploader.destroy(publicId, {
    resource_type: "image",
    type: "upload",
    invalidate: true,
  });
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAdmin();

    const { allowed } = checkRateLimit(`upload:${user._id}`, 900_000, 60);
    if (!allowed) return rateLimitResponse();

    const files = await parseUploadedImages(request);

    const results = await Promise.allSettled(files.map(uploadImage));
    const uploaded = results
      .filter((r): r is PromiseFulfilledResult<UploadedImage> => r.status === "fulfilled")
      .map((r) => r.value);
    const failed = results.find((r): r is PromiseRejectedResult => r.status === "rejected");

    if (failed) {
      await Promise.allSettled(uploaded.map((img) => destroyImage(img.publicId)));
      const reason = failed.reason instanceof Error ? failed.reason.message : "Unknown Cloudinary error";
      throw ApiError.internal(`Image upload failed: ${reason}`);
    }

    return successResponse(
      { urls: uploaded.map((img) => img.url), assets: uploaded },
      undefined,
      201
    );
  } catch (error) {
    return errorResponse(error);
  }
}
