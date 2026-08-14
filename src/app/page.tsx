import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CategoryTile from "@/components/CategoryTile";
import ProductCard from "@/components/ProductCard";

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.product.findMany({ where: { featured: true }, take: 10 }),
  ]);

  return (
    <div>
      <section className="bg-header text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <p className="text-brand font-semibold mb-2 uppercase tracking-wide text-sm">
              Phụ tùng chính hãng &middot; Giao hàng nhanh
            </p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              Phụ tùng máy cưa xích cho mọi công việc
            </h1>
            <p className="text-gray-300 mb-6">
              Xích, thanh dẫn hướng, đĩa xích, lọc gió, bugi, bộ chế hòa khí và đồ bảo hộ —
              tương thích với hầu hết các dòng máy cưa xích phổ biến.
            </p>
            <Link
              href="/danh-muc/xich-cua-may"
              className="inline-block rounded-md bg-brand px-6 py-3 font-semibold hover:bg-brand-dark"
            >
              Mua ngay
            </Link>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="h-56 w-56 rounded-full bg-brand/20 flex items-center justify-center text-8xl">
              🪚
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Danh mục sản phẩm</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((c) => (
            <CategoryTile key={c.id} category={c} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Sản phẩm nổi bật</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-white border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-sm">
          <div>
            <div className="text-3xl mb-2">🚚</div>
            <p className="font-semibold text-gray-900">Giao hàng toàn quốc</p>
            <p className="text-gray-500">Đóng gói cẩn thận, giao nhanh</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🛠️</div>
            <p className="font-semibold text-gray-900">Tư vấn kỹ thuật</p>
            <p className="text-gray-500">Hỗ trợ chọn đúng phụ tùng</p>
          </div>
          <div>
            <div className="text-3xl mb-2">✅</div>
            <p className="font-semibold text-gray-900">Chất lượng đảm bảo</p>
            <p className="text-gray-500">Kiểm tra kỹ trước khi giao</p>
          </div>
        </div>
      </section>
    </div>
  );
}
