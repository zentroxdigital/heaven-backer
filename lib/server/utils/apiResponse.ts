import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ApiError } from "./ApiError";

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export function successResponse<T>(data: T, pagination?: Pagination, status = 200) {
  return NextResponse.json(
    { success: true, data, ...(pagination ? { pagination } : {}) },
    { status }
  );
}

export function errorResponse(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: error.statusCode }
    );
  }

  if (error instanceof ZodError) {
    const message = error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("; ");
    return NextResponse.json(
      { success: false, message },
      { status: 400 }
    );
  }

  if (isMongoError(error)) {
    return handleMongoError(error);
  }

  console.error("[api] unhandled error:", error);
  return NextResponse.json(
    { success: false, message: "Internal server error" },
    { status: 500 }
  );
}

interface MongoError {
  code: number;
  keyValue?: Record<string, unknown>;
  message: string;
  name: string;
}

function isMongoError(error: unknown): error is MongoError {
  if (typeof error !== "object" || error === null) return false;
  const e = error as MongoError;
  return typeof e.code === "number" || e.name === "ValidationError" || e.name === "CastError";
}

function handleMongoError(error: MongoError) {
  if (error.code === 11000) {
    const field = error.keyValue ? Object.keys(error.keyValue).join(", ") : "field";
    return NextResponse.json(
      { success: false, message: `A record with that ${field} already exists` },
      { status: 409 }
    );
  }

  if (error.name === "ValidationError") {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }

  if (error.name === "CastError") {
    return NextResponse.json(
      { success: false, message: "Invalid ID format" },
      { status: 400 }
    );
  }

  console.error("[api] mongo error:", error);
  return NextResponse.json(
    { success: false, message: "Internal server error" },
    { status: 500 }
  );
}
