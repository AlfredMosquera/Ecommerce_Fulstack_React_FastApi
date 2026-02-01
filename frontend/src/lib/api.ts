// frontend/src/lib/api.ts

export type Product = {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  image_url?: string | null;
  attributes: Record<string, unknown>;
  tags: string[];
};

export type CartItemPayload = {
  product_id: string;
  name: string;
  price: number;
  qty: number;
};

export type CreateOrderPayload = {
  items: CartItemPayload[];
};

export type OrderItem = {
  id: number;
  product_id: string;
  name: string;
  price: number;
  qty: number;
};

export type Order = {
  id: number;
  status: string;
  total: number;
  created_at: string;
  items: OrderItem[];
};

export const API_URL =
  (import.meta as any).env?.VITE_API_URL?.toString() || "http://localhost:8000";

// ---- PRODUCTS ----
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchProduct(productId: string): Promise<Product> {
  const res = await fetch(`${API_URL}/products/${productId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ---- ORDERS ----
export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getOrders(): Promise<Order[]> {
  const res = await fetch(`${API_URL}/orders`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getOrder(orderId: number | string): Promise<Order> {
  const res = await fetch(`${API_URL}/orders/${orderId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

