import Link from "next/link";
import { formatPrice } from "@/lib/format";
import AddToCartButton from "@/components/AddToCartButton";

type Props = {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    compareAtPrice: number | null;
    image: string;
    brandFit: string;
    stock: number;
  };
};

export default function ProductCard({ product }: Props) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/san-pham/${product.slug}`} className="block aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link href={`/san-pham/${product.slug}`} className="font-medium text-sm text-gray-900 hover:text-brand line-clamp-2">
          {product.name}
        </Link>
        <p className="text-xs text-gray-500 line-clamp-1">{product.brandFit}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <span className="font-bold text-brand">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="ml-1 text-xs text-gray-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
        {product.stock > 0 ? (
          <AddToCartButton productId={product.id} className="mt-2 w-full" />
        ) : (
          <span className="mt-2 text-center text-xs text-red-500">Hết hàng</span>
        )}
      </div>
    </div>
  );
}
