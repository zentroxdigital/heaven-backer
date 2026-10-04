import { NextRequest } from "next/server";
import { getCloudinary, getCloudinaryCloudName, getCloudinaryProductFolder } from "@/lib/server/config/cloudinary";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";

function isProductPublicId(publicId: string): boolean {
  return (
    publicId.startsWith(`${getCloudinaryProductFolder()}/`) &&
    !publicId.includes("..") &&
    !publicId.includes("\\")
  );
}

function publicIdFromCloudinaryUrl(rawUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com") return null;

  let segments: string[];
  try {
    segments = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return null;
  }

  if (segments[0] !== getCloudinaryCloudName() || segments[1] !== "image" || segments[2] !== "upload") return null;

  const versionIndex = segments.findIndex((segment, index) => index >= 3 && /^v\d+$/.test(segment));
  if (versionIndex === -1 || versionIndex === segments.length - 1) return null;

  const publicIdSegments = segments.slice(versionIndex + 1);
  const filename = publicIdSegments[publicIdSegments.length - 1];
  if (!filename) return null;

  publicIdSegments[publicIdSegments.length - 1] = filename.replace(/\.[^/.]+$/, "");
  const publicId = publicIdSegments.join("/");

  return isProductPublicId(publicId) ? publicId : null;
}

function resolvePublicId(body: Record<string, unknown>): string | null {
  const candidate = [body.url, body.publicId, body.path].find(
    (value): value is string => typeof value === "string" && value.trim().length > 0
  );

  if (!candidate) return null;
  const normalized = candidate.trim();
  if (normalized.startsWith("https://")) return publicIdFromCloudinaryUrl(normalized);
  return isProductPublicId(normalized) ? normalized : null;
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const body = (await request.json()) as Record<string, unknown>;

    const publicId = resolvePublicId(body);
    if (!publicId) {
      throw ApiError.badRequest(
        `A valid Cloudinary URL or public ID inside ${getCloudinaryProductFolder()}/ is required`
      );
    }

    const result = await getCloudinary().uploader.destroy(publicId, {
      resource_type: "image",
      type: "upload",
      invalidate: true,
    });

    return successResponse({ publicId, deleted: result.result === "ok" });
  } catch (error) {
    return errorResponse(error);
  }
}
