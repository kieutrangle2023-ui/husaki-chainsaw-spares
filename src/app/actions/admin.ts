"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { ADMIN_COOKIE, expectedAdminToken, isAdminAuthenticated } from "@/lib/adminAuth";

export type AdminLoginState = { error?: string };

export async function adminLoginAction(
  _prevState: AdminLoginState,
  formData: FormData
): Promise<AdminLoginState> {
  const password = String(formData.get("password") ?? "");
  const token = expectedAdminToken();

  if (!token) {
    return { error: "Chưa cấu hình ADMIN_PASSWORD trên server." };
  }
  if (password !== process.env.ADMIN_PASSWORD) {
    return { error: "Mật khẩu không đúng." };
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect("/quan-tri/don-hang");
}

export async function adminLogoutAction() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/quan-tri");
}

const ORDER_STATUSES = ["pending", "processing", "shipped", "completed", "cancelled"] as const;

export async function updateOrderStatusAction(orderId: string, status: string) {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Không có quyền truy cập.");
  }
  if (!ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])) {
    throw new Error("Trạng thái không hợp lệ.");
  }
  await prisma.order.update({ where: { id: orderId }, data: { status } });
  revalidatePath("/quan-tri/don-hang");
}
