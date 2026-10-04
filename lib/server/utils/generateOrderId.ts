import { nextOrderSequence } from "../models/Counter";

export async function generateOrderId(): Promise<string> {
  const counter = await nextOrderSequence();
  return `RCB-${counter.seq}`;
}
