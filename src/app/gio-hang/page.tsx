import Link from "next/link";
import { getCart, cartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import CartLineItem from "@/components/CartLineItem";

export default async function CartPage() {
  const cart = await getCart();
  const items = cart?.items ?? [];
  const { subtotal, shipping, total } = cartTotals(items);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Giỏ hàng của bạn</h1>

      {items.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">
          <p className="text-gray-500 mb-4">Giỏ hàng của bạn đang trống.</p>
          <Link href="/" className="inline-block rounded-md bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark">
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 rounded-lg border border-gray-200 bg-white px-4">
            {items.map((item) => (
              <CartLineItem key={item.id} item={item} />
            ))}
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5 h-fit">
            <h2 className="font-semibold text-gray-900 mb-4">Tóm tắt đơn hàng</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Tạm tính</dt>
                <dd className="text-gray-900">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Phí vận chuyển</dt>
                <dd className="text-gray-900">
                  {shipping === 0 ? "Miễn phí" : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-gray-900">
                <dt>Tổng cộng</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <Link
              href="/thanh-toan"
              className="mt-5 block rounded-md bg-brand px-4 py-2.5 text-center font-semibold text-white hover:bg-brand-dark"
            >
              Tiến hành thanh toán
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
