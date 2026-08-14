import Link from "next/link";
import { getCart, cartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import CheckoutForm from "@/components/CheckoutForm";

export default async function CheckoutPage() {
  const cart = await getCart();
  const items = cart?.items ?? [];
  const { subtotal, shipping, total } = cartTotals(items);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">
          <p className="text-gray-500 mb-4">Giỏ hàng của bạn đang trống, không thể thanh toán.</p>
          <Link href="/" className="inline-block rounded-md bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Thanh toán</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 rounded-lg border border-gray-200 bg-white p-5">
          <CheckoutForm />
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5 h-fit">
          <h2 className="font-semibold text-gray-900 mb-4">Đơn hàng của bạn</h2>
          <ul className="space-y-3 mb-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.product.name} <span className="text-gray-400">x{item.quantity}</span>
                </span>
                <span className="text-gray-900 font-medium">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 text-sm border-t border-gray-200 pt-3">
            <div className="flex justify-between">
              <dt className="text-gray-500">Tạm tính</dt>
              <dd className="text-gray-900">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Phí vận chuyển</dt>
              <dd className="text-gray-900">{shipping === 0 ? "Miễn phí" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-gray-900">
              <dt>Tổng cộng</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
