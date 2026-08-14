import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  const results = query
    ? await prisma.product.findMany({
        where: {
          OR: [
            { name: { contains: query } },
            { sku: { contains: query } },
            { description: { contains: query } },
            { brandFit: { contains: query } },
          ],
        },
        orderBy: { name: "asc" },
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Kết quả tìm kiếm</h1>
      <p className="text-gray-500 mb-6">
        {query ? (
          <>
            {results.length} kết quả cho &ldquo;<span className="text-gray-900">{query}</span>&rdquo;
          </>
        ) : (
          "Nhập từ khóa để tìm sản phẩm."
        )}
      </p>

      {query && results.length === 0 && (
        <p className="text-gray-500">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
