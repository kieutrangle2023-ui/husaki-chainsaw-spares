import Link from "next/link";

type Props = {
  category: { slug: string; name: string; image: string | null };
};

export default function CategoryTile({ category }: Props) {
  return (
    <Link
      href={`/danh-muc/${category.slug}`}
      className="group flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 text-center shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="h-20 w-20 overflow-hidden rounded-full bg-gray-50">
        {category.image && (
          <img
            src={category.image}
            alt={category.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform"
          />
        )}
      </div>
      <span className="text-sm font-medium text-gray-800 group-hover:text-brand">
        {category.name}
      </span>
    </Link>
  );
}
