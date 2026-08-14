import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Footer() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    take: 6,
  });

  return (
    <footer className="mt-16 bg-header text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white font-bold text-sm">
              H
            </span>
            <span className="font-bold text-white">Husaki</span>
          </div>
          <p className="text-gray-400">
            Chuyên cung cấp phụ tùng thay thế cho máy cưa xích: xích, thanh dẫn hướng, đĩa
            xích, lọc gió, bugi, bộ chế hòa khí và nhiều hơn nữa.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Danh mục</h3>
          <ul className="space-y-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/danh-muc/${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2">
            <li><Link href="/gio-hang" className="hover:text-white">Giỏ hàng</Link></li>
            <li><Link href="/thanh-toan" className="hover:text-white">Thanh toán</Link></li>
            <li><Link href="/tim-kiem" className="hover:text-white">Tìm kiếm sản phẩm</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Liên hệ</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Hotline: 1900 1234</li>
            <li>Email: support@husaki.example</li>
            <li>Giờ làm việc: 8:00 - 17:30, T2 - T7</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Husaki Spares. Đây là trang web demo phục vụ mục đích học tập.
      </div>
    </footer>
  );
}
