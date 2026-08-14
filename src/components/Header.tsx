import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCart, cartTotals } from "@/lib/cart";

export default async function Header() {
  const [categories, cart] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    getCart(),
  ]);
  const { itemCount } = cartTotals(cart?.items ?? []);

  return (
    <header className="sticky top-0 z-50 bg-header text-white shadow">
      <div className="bg-brand-dark text-white text-xs">
        <div className="mx-auto max-w-7xl px-4 py-1.5 flex justify-between items-center">
          <span>Giao hàng toàn quốc &middot; Hỗ trợ kỹ thuật miễn phí</span>
          <span className="hidden sm:inline">Hotline: 1900 1234</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white font-bold text-lg">
            H
          </span>
          <span className="leading-tight">
            <span className="block font-bold text-lg tracking-tight">Husaki</span>
            <span className="block text-[11px] text-gray-300">Phụ tùng máy cưa xích</span>
          </span>
        </Link>

        <form action="/tim-kiem" method="GET" className="flex-1 min-w-[200px]">
          <div className="flex">
            <input
              type="text"
              name="q"
              placeholder="Tìm xích cưa, thanh dẫn hướng, bugi..."
              className="w-full rounded-l-md px-3 py-2 text-sm text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-md bg-brand px-4 py-2 text-sm font-semibold hover:bg-brand-dark"
            >
              Tìm
            </button>
          </div>
        </form>

        <Link
          href="/gio-hang"
          className="flex items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-sm font-medium hover:bg-white/10 shrink-0"
        >
          <span aria-hidden>🛒</span>
          <span>Giỏ hàng</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold">
            {itemCount}
          </span>
        </Link>
      </div>

      <nav className="border-t border-white/10 bg-header">
        <div className="mx-auto max-w-7xl px-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 py-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/danh-muc/${c.slug}`} className="text-gray-200 hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
