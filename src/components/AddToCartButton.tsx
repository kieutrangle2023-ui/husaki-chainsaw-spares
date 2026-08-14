"use client";

import { useState, useTransition } from "react";
import { addToCartAction } from "@/app/actions/cart";

type Props = {
  productId: string;
  quantity?: number;
  className?: string;
};

export default function AddToCartButton({ productId, quantity = 1, className = "" }: Props) {
  const [isPending, startTransition] = useTransition();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    startTransition(async () => {
      await addToCartAction(productId, quantity);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`rounded-md bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60 ${className}`}
    >
      {isPending ? "Đang thêm..." : justAdded ? "Đã thêm ✓" : "Thêm vào giỏ"}
    </button>
  );
}
