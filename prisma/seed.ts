import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Free-license stock photos (Pexels License: free for commercial use, no
// attribution required). Generic tool/engine-part photography — not actual
// photos of these fictional SKUs, and not branded Stihl/Husqvarna parts.
// One representative photo per category; all products in that category
// share it since we have no per-SKU real photography.
function pexelsUrl(photoId: string): string {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=800`;
}

type CategorySeed = {
  name: string;
  slug: string;
  description: string;
  photoId: string;
  products: {
    name: string;
    sku: string;
    price: number;
    compareAtPrice?: number;
    brandFit: string;
    description: string;
    stock: number;
    featured?: boolean;
  }[];
};

const categories: CategorySeed[] = [
  {
    name: "Xích cưa máy",
    slug: "xich-cua-may",
    description: "Xích cưa chất lượng cao, tương thích nhiều dòng máy cưa xích phổ biến.",
    photoId: "35930741",
    products: [
      { name: "Xích cưa 3/8\" LP 50 mắt", sku: "CH-3850", price: 24.9, compareAtPrice: 29.9, brandFit: "Phù hợp Stihl MS170/180/181/211", description: "Xích bước 3/8\" Low Profile, 50 mắt xích, độ bền cao, cắt mượt cho công việc gia đình.", stock: 84, featured: true },
      { name: "Xích cưa .325\" 64 mắt", sku: "CH-32564", price: 27.5, brandFit: "Phù hợp Husqvarna 435/440/450", description: "Xích bước .325\", 64 mắt, thiết kế giảm rung, phù hợp máy cưa tầm trung.", stock: 60 },
      { name: "Xích cưa 3/8\" 72 mắt chuyên nghiệp", sku: "CH-3872P", price: 34.9, brandFit: "Phù hợp Stihl MS361/362/441", description: "Xích chuyên nghiệp bước 3/8\", 72 mắt, thép hợp kim chống mài mòn.", stock: 40 },
      { name: "Xích cưa 1/4\" mini 56 mắt", sku: "CH-1456", price: 19.9, brandFit: "Phù hợp cưa cắt tỉa mini", description: "Xích mini bước 1/4\" cho máy cưa cắt tỉa cầm tay, nhẹ và chính xác.", stock: 55 },
    ],
  },
  {
    name: "Thanh dẫn hướng (Lam)",
    slug: "thanh-dan-huong",
    description: "Thanh dẫn hướng (guide bar) thay thế cho nhiều dòng máy cưa xích.",
    photoId: "28641549",
    products: [
      { name: "Thanh dẫn hướng 16\" 3/8\" LP", sku: "BAR-16LP", price: 39.9, brandFit: "Phù hợp Stihl MS170/180/211", description: "Thanh dẫn hướng dài 16 inch, bước 3/8\" LP, đầu thanh chống mòn.", stock: 30, featured: true },
      { name: "Thanh dẫn hướng 18\" .325\"", sku: "BAR-18325", price: 44.5, brandFit: "Phù hợp Husqvarna 445/450/450e", description: "Thanh dẫn hướng 18 inch bước .325\", thân thép rèn chịu lực.", stock: 25 },
      { name: "Thanh dẫn hướng 20\" 3/8\" chuyên nghiệp", sku: "BAR-20PRO", price: 54.9, brandFit: "Phù hợp Stihl MS361/441/461", description: "Thanh dẫn hướng chuyên nghiệp 20 inch, dùng cho khai thác gỗ nặng.", stock: 18 },
      { name: "Thanh dẫn hướng mini 12\" 1/4\"", sku: "BAR-12MINI", price: 29.9, brandFit: "Phù hợp cưa cắt tỉa mini", description: "Thanh dẫn hướng ngắn 12 inch cho công việc cắt tỉa cành nhỏ.", stock: 22 },
    ],
  },
  {
    name: "Đĩa xích & Trống ly hợp",
    slug: "dia-xich-trong-ly-hop",
    description: "Đĩa xích (sprocket) và trống ly hợp thay thế, độ bền cao.",
    photoId: "37811511",
    products: [
      { name: "Đĩa xích 3/8\" 7 răng", sku: "SPR-3807", price: 16.9, brandFit: "Phù hợp Stihl MS170/180/211", description: "Đĩa xích 7 răng bước 3/8\", thép tôi cứng, lắp vừa khít.", stock: 45, featured: true },
      { name: "Trống ly hợp kèm đĩa xích .325\"", sku: "SPR-CLU325", price: 22.5, brandFit: "Phù hợp Husqvarna 435/440/450", description: "Bộ trống ly hợp tích hợp đĩa xích bước .325\", 7 răng.", stock: 33 },
      { name: "Đĩa xích 3/8\" 8 răng chuyên nghiệp", sku: "SPR-3808P", price: 24.9, brandFit: "Phù hợp Stihl MS361/441", description: "Đĩa xích 8 răng cho các dòng máy công suất lớn.", stock: 20 },
      { name: "Bộ vòng bi trống ly hợp", sku: "SPR-BEAR01", price: 9.9, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Vòng bi kim thay thế cho trống ly hợp, giảm ma sát khi vận hành.", stock: 70 },
    ],
  },
  {
    name: "Lọc gió",
    slug: "loc-gio",
    description: "Lọc gió thay thế giúp bảo vệ động cơ, tăng tuổi thọ máy.",
    photoId: "11074558",
    products: [
      { name: "Lọc gió tiêu chuẩn", sku: "AF-STD01", price: 8.9, brandFit: "Phù hợp Stihl MS170/180/181/211", description: "Lọc gió dạng lưới tiêu chuẩn, dễ dàng vệ sinh và thay thế.", stock: 95, featured: true },
      { name: "Lọc gió hiệu suất cao HD", sku: "AF-HD02", price: 12.9, brandFit: "Phù hợp Husqvarna 445/450/450e", description: "Lọc gió hiệu suất cao, lọc bụi tốt hơn cho môi trường làm việc nhiều bụi.", stock: 50 },
      { name: "Lọc gió chuyên nghiệp lưới kép", sku: "AF-PRO03", price: 15.9, brandFit: "Phù hợp Stihl MS361/441/461", description: "Lưới lọc kép, tăng thời gian sử dụng giữa các lần vệ sinh.", stock: 28 },
      { name: "Bộ lọc gió + lọc nhiên liệu", sku: "AF-COMBO04", price: 18.5, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Combo lọc gió và lọc nhiên liệu thay thế trọn bộ.", stock: 40 },
    ],
  },
  {
    name: "Bugi",
    slug: "bugi",
    description: "Bugi đánh lửa chất lượng cao cho máy cưa xích 2 thì.",
    photoId: "36086528",
    products: [
      { name: "Bugi tiêu chuẩn NGK tương đương", sku: "SP-STD01", price: 6.9, brandFit: "Phù hợp đa số máy cưa xích 2 thì", description: "Bugi đánh lửa ổn định, khởi động dễ dàng ở mọi điều kiện thời tiết.", stock: 120, featured: true },
      { name: "Bugi chống ẩm", sku: "SP-WR02", price: 8.5, brandFit: "Phù hợp Stihl/Husqvarna dòng phổ thông", description: "Bugi chống ẩm, khởi động ổn định trong điều kiện độ ẩm cao.", stock: 60 },
      { name: "Bugi hiệu suất Iridium", sku: "SP-IRI03", price: 12.9, brandFit: "Phù hợp máy cưa xích chuyên nghiệp", description: "Đầu Iridium bền hơn, đánh lửa mạnh, tiết kiệm nhiên liệu.", stock: 35 },
      { name: "Bộ 2 bugi tiêu chuẩn", sku: "SP-PACK04", price: 12.5, brandFit: "Phù hợp đa số máy cưa xích 2 thì", description: "Combo 2 bugi tiêu chuẩn, tiết kiệm chi phí dự phòng.", stock: 50 },
    ],
  },
  {
    name: "Bộ chế hòa khí",
    slug: "bo-che-hoa-khi",
    description: "Bộ chế hòa khí (carburetor) thay thế, chỉnh xăng gió chính xác.",
    photoId: "9666306",
    products: [
      { name: "Bộ chế hòa khí tiêu chuẩn", sku: "CB-STD01", price: 29.9, brandFit: "Phù hợp Stihl MS170/180/181/211", description: "Bộ chế hòa khí thay thế trực tiếp, không cần chỉnh sửa.", stock: 26, featured: true },
      { name: "Bộ chế hòa khí Walbro tương đương", sku: "CB-WAL02", price: 34.9, brandFit: "Phù hợp Husqvarna 435/440/450", description: "Thiết kế tương đương Walbro, vận hành ổn định, dễ khởi động.", stock: 20 },
      { name: "Bộ chế hòa khí chuyên nghiệp", sku: "CB-PRO03", price: 42.5, brandFit: "Phù hợp Stihl MS361/441/461", description: "Dành cho máy công suất lớn, độ bền cao, chỉnh ga chính xác.", stock: 14 },
      { name: "Bộ sửa chữa chế hòa khí (gasket kit)", sku: "CB-KIT04", price: 9.9, brandFit: "Phù hợp đa số bộ chế hòa khí phổ thông", description: "Bộ gioăng, màng, kim xăng để tự sửa chữa bộ chế hòa khí.", stock: 45 },
    ],
  },
  {
    name: "Ống dẫn nhiên liệu & dầu",
    slug: "ong-dan-nhien-lieu-dau",
    description: "Ống dẫn nhiên liệu, dầu bôi trơn xích, chịu nhiệt và dầu tốt.",
    photoId: "12551333",
    products: [
      { name: "Ống dẫn nhiên liệu 1m", sku: "FL-FUEL01", price: 5.9, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Ống nhiên liệu chịu xăng pha nhớt, độ bền cao.", stock: 100, featured: true },
      { name: "Ống dẫn dầu bôi trơn xích 1m", sku: "FL-OIL02", price: 5.5, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Ống dẫn dầu bôi trơn xích, chịu nhiệt tốt.", stock: 90 },
      { name: "Bộ ống nhiên liệu + lọc + đầu hút", sku: "FL-KIT03", price: 11.9, brandFit: "Phù hợp Stihl MS170/180/211", description: "Combo đầy đủ ống nhiên liệu, lọc và đầu hút xăng.", stock: 40 },
      { name: "Nắp bình xăng + gioăng", sku: "FL-CAP04", price: 7.9, brandFit: "Phù hợp Husqvarna dòng phổ thông", description: "Nắp bình xăng thay thế kèm gioăng cao su kín khít.", stock: 38 },
    ],
  },
  {
    name: "Bộ giật nổ (Recoil Starter)",
    slug: "bo-giat-no",
    description: "Bộ giật nổ và dây khởi động thay thế cho máy cưa xích.",
    photoId: "439223",
    products: [
      { name: "Bộ giật nổ hoàn chỉnh", sku: "RS-FULL01", price: 32.9, brandFit: "Phù hợp Stihl MS170/180/181/211", description: "Bộ giật nổ lắp trực tiếp, đã bao gồm dây và lò xo.", stock: 22, featured: true },
      { name: "Dây giật nổ + tay cầm", sku: "RS-CORD02", price: 6.9, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Dây giật nổ thay thế kèm tay cầm, độ bền kéo cao.", stock: 65 },
      { name: "Lò xo hồi bộ giật nổ", sku: "RS-SPR03", price: 8.5, brandFit: "Phù hợp Husqvarna 435/440/450", description: "Lò xo hồi cho bộ giật nổ, thép đàn hồi chất lượng cao.", stock: 40 },
      { name: "Bộ giật nổ chuyên nghiệp", sku: "RS-PRO04", price: 38.9, brandFit: "Phù hợp Stihl MS361/441/461", description: "Bộ giật nổ bền bỉ cho máy cưa công suất lớn, dùng chuyên nghiệp.", stock: 15 },
    ],
  },
  {
    name: "Piston & Xi-lanh",
    slug: "piston-xi-lanh",
    description: "Bộ piston, xi-lanh và gioăng phớt cho động cơ máy cưa xích.",
    photoId: "190539",
    products: [
      { name: "Bộ piston & xi-lanh 38mm", sku: "PC-38MM01", price: 49.9, brandFit: "Phù hợp Stihl MS170/180", description: "Bộ piston xi-lanh đường kính 38mm, đã bao gồm gioăng, phớt.", stock: 12, featured: true },
      { name: "Bộ piston & xi-lanh 40mm", sku: "PC-40MM02", price: 54.9, brandFit: "Phù hợp Stihl MS181/211", description: "Bộ piston xi-lanh đường kính 40mm, hợp kim nhôm mạ crôm.", stock: 10 },
      { name: "Bộ piston & xi-lanh 41mm", sku: "PC-41MM03", price: 59.9, brandFit: "Phù hợp Husqvarna 445/450", description: "Bộ piston xi-lanh đường kính 41mm cho dòng máy tầm trung.", stock: 9 },
      { name: "Bộ gioăng phớt động cơ đầy đủ", sku: "PC-GASKIT04", price: 14.9, brandFit: "Phù hợp đa số máy cưa xích phổ thông", description: "Bộ gioăng, phớt trục đầy đủ để đại tu động cơ.", stock: 30 },
    ],
  },
  {
    name: "Đồ bảo hộ",
    slug: "do-bao-ho",
    description: "Trang bị bảo hộ an toàn khi vận hành máy cưa xích.",
    photoId: "37892679",
    products: [
      { name: "Găng tay chống cắt", sku: "SG-GLOVE01", price: 22.9, brandFit: "Size M/L/XL", description: "Găng tay chống cắt đạt chuẩn, tăng độ bám khi cầm máy.", stock: 48, featured: true },
      { name: "Quần chống cắt (chaps)", sku: "SG-CHAP02", price: 79.9, brandFit: "Size M/L/XL", description: "Quần chống cắt bảo vệ chân, vật liệu nhiều lớp chống xích cắt.", stock: 20 },
      { name: "Mũ bảo hộ có kính & chụp tai", sku: "SG-HELMET03", price: 45.9, brandFit: "Size điều chỉnh được", description: "Mũ bảo hộ tích hợp kính chắn và chụp tai chống ồn.", stock: 25 },
      { name: "Kính bảo hộ chống bụi", sku: "SG-GLASS04", price: 9.9, brandFit: "Size điều chỉnh được", description: "Kính bảo hộ trong suốt, chống bụi và mảnh vụn văng bắn.", stock: 60 },
    ],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  let sortOrder = 0;
  for (const cat of categories) {
    const image = pexelsUrl(cat.photoId);

    const category = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image,
        sortOrder: sortOrder++,
      },
    });

    for (const p of cat.products) {
      const slug = slugify(`${p.name}-${p.sku}`);
      await prisma.product.create({
        data: {
          name: p.name,
          sku: p.sku,
          slug,
          description: p.description,
          price: p.price,
          compareAtPrice: p.compareAtPrice,
          image,
          brandFit: p.brandFit,
          stock: p.stock,
          featured: p.featured ?? false,
          categoryId: category.id,
        },
      });
    }
  }

  const productCount = await prisma.product.count();
  const categoryCount = await prisma.category.count();
  console.log(`Seeded ${categoryCount} categories and ${productCount} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
