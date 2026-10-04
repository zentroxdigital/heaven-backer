import { api, ApiClientError } from "./client";
import type { DeliveryArea } from "@/lib/types";

export interface DeliveryAreaInput {
  name: string;
  charge: number;
  isActive: boolean;
}

const DEVELOPMENT_PREVIEW_AREAS: DeliveryArea[] = [
  {
    _id: "00000000-0000-4000-8000-000000000001",
    name: "Feni Sadar",
    charge: 50,
    isActive: true,
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
  },
  {
    _id: "00000000-0000-4000-8000-000000000002",
    name: "Chhagalnaiya",
    charge: 120,
    isActive: false,
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
  },
  {
    _id: "00000000-0000-4000-8000-000000000003",
    name: "Fulgazi",
    charge: 120,
    isActive: false,
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
  },
];

async function withDevelopmentPreview(
  request: Promise<DeliveryArea[]>,
  activeOnly: boolean
): Promise<DeliveryArea[]> {
  try {
    return await request;
  } catch (error) {
    if (process.env.NODE_ENV === "development" && error instanceof ApiClientError && error.status === 404) {
      return activeOnly
        ? DEVELOPMENT_PREVIEW_AREAS.filter((area) => area.isActive)
        : DEVELOPMENT_PREVIEW_AREAS;
    }
    throw error;
  }
}

export function fetchActiveDeliveryAreas() {
  return withDevelopmentPreview(api.get<DeliveryArea[]>("/delivery-areas"), true);
}

export function fetchDeliveryAreas() {
  return withDevelopmentPreview(api.get<DeliveryArea[]>("/delivery-areas/admin", { auth: true }), false);
}

export function createDeliveryArea(payload: DeliveryAreaInput) {
  return api.post<DeliveryArea>("/delivery-areas", payload, { auth: true });
}

export function updateDeliveryArea(id: string, payload: Partial<DeliveryAreaInput>) {
  return api.patch<DeliveryArea>(`/delivery-areas/${id}`, payload, { auth: true });
}

export function deleteDeliveryArea(id: string) {
  return api.delete<null>(`/delivery-areas/${id}`, { auth: true });
}
