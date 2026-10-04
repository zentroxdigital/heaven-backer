import { ApiError } from "./ApiError";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_FILE_SIZE = 8 * 1024 * 1024;
const MAX_FILES = 6;

export interface ParsedFile {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
}

export async function parseUploadedImages(request: Request): Promise<ParsedFile[]> {
  const formData = await request.formData();
  const files = formData.getAll("images");

  if (files.length === 0) {
    throw ApiError.badRequest("No images provided");
  }

  if (files.length > MAX_FILES) {
    throw ApiError.badRequest(`Maximum ${MAX_FILES} images allowed`);
  }

  const parsed: ParsedFile[] = [];

  for (const file of files) {
    if (!(file instanceof File)) {
      throw ApiError.badRequest("Invalid file upload");
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      throw ApiError.badRequest(`File type ${file.type} is not allowed. Allowed: ${ALLOWED_MIME_TYPES.join(", ")}`);
    }

    if (file.size > MAX_FILE_SIZE) {
      throw ApiError.badRequest(`File ${file.name} exceeds maximum size of 8MB`);
    }

    const arrayBuffer = await file.arrayBuffer();
    parsed.push({
      buffer: Buffer.from(arrayBuffer),
      mimetype: file.type,
      originalname: file.name,
    });
  }

  return parsed;
}
