"use client";

import { useActionState } from "react";
import { placeOrderAction, type CheckoutState } from "@/app/actions/checkout";

const initialState: CheckoutState = {};

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

export default function CheckoutForm() {
  const [state, formAction, isPending] = useActionState(placeOrderAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{state.error}</p>
      )}

      <div>
        <label className={labelClass} htmlFor="customerName">Họ và tên *</label>
        <input id="customerName" name="customerName" required className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Số điện thoại *</label>
          <input id="phone" name="phone" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="address">Địa chỉ *</label>
        <input id="address" name="address" required className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass} htmlFor="suburb">Phường/Xã *</label>
          <input id="suburb" name="suburb" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="state">Tỉnh/Thành *</label>
          <input id="state" name="state" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="postcode">Mã bưu điện *</label>
          <input id="postcode" name="postcode" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="notes">Ghi chú (tùy chọn)</label>
        <textarea id="notes" name="notes" rows={3} className={inputClass} />
      </div>

      <p className="text-xs text-gray-400">
        Đây là trang demo: đơn hàng sẽ được lưu lại nhưng không có bước xử lý thanh toán thật.
      </p>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-brand px-4 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {isPending ? "Đang xử lý..." : "Đặt hàng"}
      </button>
    </form>
  );
}
