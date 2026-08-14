"use client";

import { useTransition } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { updateCartItemAction, removeCartItemAction } from "@/app/actions/cart";

type Props = {
  item: {
    id: string;
    quantity: number;
    product: {
      slug: string;
      name: string;
      price: number;
      image: string;
    };
  };
};

export default function CartLineItem({ item }: Props) {
  const [isPending, startTransition] = useTransition();

  function changeQuantity(next: number) {
    startTransition(async () => {
      await updateCartItemAction(item.id, next);
    });
  }

  function remove() {
    startTransition(async () => {
      await removeCartItemAction(item.id);
    });
  }

  return (
    <div className={`flex items-center gap-4 py-4 border-b border-gray-200 ${isPending ? "opacity-50" : ""}`}>
      <Link href={`/san-pham/${item.product.slug}`} className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-gray-50">
        <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/san-pham/${item.product.slug}`} className="font-medium text-sm text-gray-900 hover:text-brand line-clamp-2">
          {item.product.name}
        </Link>
        <p className="text-brand font-semibold text-sm mt-1">{formatPrice(item.product.price)}</p>
      </div>
      <div className="flex items-center rounded-md border border-gray-300">
        <button
          type="button"
          onClick={() => changeQuantity(item.quantity - 1)}
          disabled={isPending}
          className="px-2.5 py-1.5 text-gray-600 hover:text-brand"
          aria-label="Giảm số lượng"
        >
          −
        </button>
        <span className="w-8 text-center text-sm">{item.quantity}</span>
        <button
          type="button"
          onClick={() => changeQuantity(item.quantity + 1)}
          disabled={isPending}
          className="px-2.5 py-1.5 text-gray-600 hover:text-brand"
          aria-label="Tăng số lượng"
        >
          +
        </button>
      </div>
      <p className="w-24 text-right font-semibold text-gray-900 text-sm">
        {formatPrice(item.product.price * item.quantity)}
      </p>
      <button
        type="button"
        onClick={remove}
        disabled={isPending}
        className="text-gray-400 hover:text-red-500"
        aria-label="Xóa sản phẩm"
      >
        ✕
      </button>
    </div>
  );
}
