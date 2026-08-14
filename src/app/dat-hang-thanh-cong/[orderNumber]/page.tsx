import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Đặt hàng thành công!</h1>
        <p className="text-gray-500 mb-6">
          Cảm ơn bạn, {order.customerName}. Mã đơn hàng của bạn là{" "}
          <span className="font-semibold text-gray-900">{order.orderNumber}</span>.
        </p>

        <div className="text-left rounded-md border border-gray-200 divide-y divide-gray-100 mb-6">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between px-4 py-2 text-sm">
              <span className="text-gray-700">
                {item.name} <span className="text-gray-400">x{item.quantity}</span>
              </span>
              <span className="text-gray-900 font-medium">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between px-4 py-2 text-sm">
            <span className="text-gray-500">Phí vận chuyển</span>
            <span className="text-gray-900">
              {order.shipping === 0 ? "Miễn phí" : formatPrice(order.shipping)}
            </span>
          </div>
          <div className="flex justify-between px-4 py-3 font-bold text-gray-900">
            <span>Tổng cộng</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-400 mb-6">
          Đây là đơn hàng demo, chưa có bước xử lý thanh toán thật.
        </p>

        <Link href="/" className="inline-block rounded-md bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
