"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCartToken, cartTotals } from "@/lib/cart";

export type CheckoutState = { error?: string };

export async function placeOrderAction(
  _prevState: CheckoutState,
  formData: FormData
): Promise<CheckoutState> {
  const token = await getCartToken();
  if (!token) return { error: "Không tìm thấy giỏ hàng." };

  const cart = await prisma.cart.findUnique({
    where: { token },
    include: { items: { include: { product: true } } },
  });

  if (!cart || cart.items.length === 0) {
    return { error: "Giỏ hàng của bạn đang trống." };
  }

  const customerName = String(formData.get("customerName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const suburb = String(formData.get("suburb") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const postcode = String(formData.get("postcode") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!customerName || !email || !phone || !address || !suburb || !state || !postcode) {
    return { error: "Vui lòng điền đầy đủ các trường bắt buộc." };
  }

  const { subtotal, shipping, total } = cartTotals(cart.items);
  const orderNumber = `CS${Date.now().toString().slice(-9)}`;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      customerName,
      email,
      phone,
      address,
      suburb,
      state,
      postcode,
      notes: notes || null,
      subtotal,
      shipping,
      total,
      items: {
        create: cart.items.map((i) => ({
          productId: i.productId,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
        })),
      },
    },
  });

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

  redirect(`/dat-hang-thanh-cong/${order.orderNumber}`);
}
