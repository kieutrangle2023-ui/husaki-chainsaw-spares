import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const CART_COOKIE = "cart_token";

export async function getCartToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(CART_COOKIE)?.value ?? null;
}

export async function getCart() {
  const token = await getCartToken();
  if (!token) return null;

  return prisma.cart.upsert({
    where: { token },
    update: {},
    create: { token },
    include: {
      items: {
        include: { product: true },
        orderBy: { id: "asc" },
      },
    },
  });
}

export function cartTotals(items: { quantity: number; product: { price: number } }[]) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = items.length === 0 ? 0 : subtotal >= 100 ? 0 : 9.9;
  const total = subtotal + shipping;
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  return { subtotal, shipping, total, itemCount };
}
