"use client";

import { useState, useTransition } from "react";
import { addToCartAction } from "@/app/actions/cart";

export default function ProductQuantityAdd({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    startTransition(async () => {
      await addToCartAction(productId, quantity);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    });
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-md border border-gray-300">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="px-3 py-2 text-gray-600 hover:text-brand"
          aria-label="Giảm số lượng"
        >
          −
        </button>
        <span className="w-8 text-center text-sm">{quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity((q) => q + 1)}
          className="px-3 py-2 text-gray-600 hover:text-brand"
          aria-label="Tăng số lượng"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={handleAdd}
        disabled={isPending}
        className="rounded-md bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {isPending ? "Đang thêm..." : justAdded ? "Đã thêm vào giỏ ✓" : "Thêm vào giỏ hàng"}
      </button>
    </div>
  );
}
