import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import OrderStatusSelect from "@/components/OrderStatusSelect";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/quan-tri");
  }

  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/quan-tri/don-hang" className="text-sm text-brand hover:underline">
        ← Danh sách đơn hàng
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng {order.orderNumber}</h1>
          <p className="text-sm text-gray-500">
            Đặt lúc {order.createdAt.toLocaleString("vi-VN")}
          </p>
        </div>
        <OrderStatusSelect orderId={order.id} status={order.status} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900 mb-3">Thông tin khách hàng</h2>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-gray-500">Họ tên</dt>
              <dd className="text-gray-900 text-right">{order.customerName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-500">Email</dt>
              <dd className="text-gray-900 text-right">{order.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-500">Điện thoại</dt>
              <dd className="text-gray-900 text-right">{order.phone}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900 mb-3">Địa chỉ giao hàng</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            {order.address}, {order.suburb}, {order.state} {order.postcode}
          </p>
          {order.notes && (
            <p className="text-sm text-gray-500 mt-3">
              <span className="font-medium text-gray-700">Ghi chú: </span>
              {order.notes}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5">
        <h2 className="font-semibold text-gray-900 mb-3">Sản phẩm</h2>
        <div className="divide-y divide-gray-100">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between py-2 text-sm">
              <span className="text-gray-700">
                {item.name} <span className="text-gray-400">x{item.quantity}</span>
              </span>
              <span className="font-medium text-gray-900">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <dl className="space-y-1.5 text-sm border-t border-gray-200 mt-3 pt-3">
          <div className="flex justify-between">
            <dt className="text-gray-500">Tạm tính</dt>
            <dd className="text-gray-900">{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Phí vận chuyển</dt>
            <dd className="text-gray-900">
              {order.shipping === 0 ? "Miễn phí" : formatPrice(order.shipping)}
            </dd>
          </div>
          <div className="flex justify-between font-bold text-gray-900 border-t border-gray-200 pt-2">
            <dt>Tổng cộng</dt>
            <dd>{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
