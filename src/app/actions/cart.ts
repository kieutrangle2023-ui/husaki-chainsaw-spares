"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCartToken } from "@/lib/cart";

async function ensureCartId(): Promise<string> {
  const token = await getCartToken();
  if (!token) throw new Error("Không tìm thấy giỏ hàng.");
  const cart = await prisma.cart.upsert({
    where: { token },
    update: {},
    create: { token },
  });
  return cart.id;
}

export async function addToCartAction(productId: string, quantity: number = 1) {
  const cartId = await ensureCartId();

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId, productId } },
    update: { quantity: { increment: quantity } },
    create: { cartId, productId, quantity },
  });

  revalidatePath("/", "layout");
}

export async function updateCartItemAction(itemId: string, quantity: number) {
  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: itemId } }).catch(() => {});
  } else {
    await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } }).catch(() => {});
  }
  revalidatePath("/", "layout");
}

export async function removeCartItemAction(itemId: string) {
  await prisma.cartItem.delete({ where: { id: itemId } }).catch(() => {});
  revalidatePath("/", "layout");
}
