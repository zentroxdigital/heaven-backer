import { env } from "../config/env";
import { IOrder } from "../models/Order";

export class WhatsAppError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = "WhatsAppError";
  }
}

export async function sendAdminOrderAlert(order: IOrder): Promise<void> {
  const { accessToken, phoneNumberId, adminNumber, apiVersion, templateName, templateLang } = env.whatsapp;

  if (!accessToken || !phoneNumberId || !adminNumber) {
    throw new WhatsAppError("WhatsApp Cloud API is not configured");
  }

  const itemsSummary = order.items
    .map((item) => {
      const variant = [item.servingSize, item.flavor].filter(Boolean).join("/");
      return `${item.title}${variant ? ` (${variant})` : ""} x${item.quantity}`;
    })
    .join(", ");

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: adminNumber,
        type: "template",
        template: {
          name: templateName,
          language: { code: templateLang },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: order.orderId },
                { type: "text", text: order.customer.name },
                { type: "text", text: order.customer.phone },
                { type: "text", text: `${order.customer.address}, ${order.customer.city}` },
                { type: "text", text: itemsSummary },
                { type: "text", text: order.totalAmount.toString() },
                { type: "text", text: order.paymentMethod },
              ],
            },
          ],
        },
      }),
    });
  } catch (err) {
    throw new WhatsAppError("Failed to reach WhatsApp Cloud API", err);
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new WhatsAppError(`WhatsApp Cloud API request failed (HTTP ${response.status}): ${body}`);
  }
}
