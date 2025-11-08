/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiBaseUrl } from "@/src/config/config";

export const createOrder = async (order: any) => {
  try {
    const res = await fetch(`${apiBaseUrl}/orders/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    // Try to parse JSON even when not OK so we can surface server messages
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data?.message || `Create order failed: ${res.status} ${res.statusText}`);
    }

    return data;
  } catch (error: any) {
    console.error("createOrder error:", error);
    return { error: error?.message || "Unexpected error" };
  }
};
