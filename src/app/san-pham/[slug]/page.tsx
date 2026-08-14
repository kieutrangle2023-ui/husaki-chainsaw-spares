import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import ProductQuantityAdd from "@/components/ProductQuantityAdd";
import ProductCard from "@/components/ProductCard";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, id: { not: product.id } },
    take: 4,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-brand">Trang chủ</Link>
        <span className="mx-2">/</span>
        <Link href={`/danh-muc/${product.category.slug}`} className="hover:text-brand">
          {product.category.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-50 border border-gray-200">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div>
          <p className="text-xs text-gray-400 mb-1">SKU: {product.sku}</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-sm text-gray-500 mb-4">{product.brandFit}</p>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-brand">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

          <p className="text-sm mb-6">
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">
                Còn hàng ({product.stock} sản phẩm)
              </span>
            ) : (
              <span className="text-red-500 font-medium">Hết hàng</span>
            )}
          </p>

          {product.stock > 0 && <ProductQuantityAdd productId={product.id} />}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sản phẩm liên quan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
