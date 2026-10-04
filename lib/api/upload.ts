import { ApiClientError } from "./client";
import type { ApiResponse } from "@/lib/types";

const API_URL = "/api";

/**
 * Uploads product images as multipart/form-data. FormData sets its own
 * Content-Type boundary; the HTTP-only auth cookie is included by fetch.
 */
export async function uploadProductImages(files: File[]): Promise<string[]> {
  const formData = new FormData();
  files.forEach((file) => formData.append("images", file));

  const res = await fetch(`${API_URL}/upload/images`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const json = (await res.json().catch(() => null)) as ApiResponse<{ urls: string[] }> | null;

  if (!res.ok || !json) {
    throw new ApiClientError(res.status, json?.message ?? "Image upload failed");
  }

  return json.data.urls;
}
