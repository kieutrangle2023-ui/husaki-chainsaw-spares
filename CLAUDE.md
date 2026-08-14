# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Tổng quan dự án

Đây là website thương mại điện tử demo bán phụ tùng máy cưa xích (bố cục lấy cảm hứng từ
chainsawspares.com.au, thương hiệu riêng "Husaki Spares"). Toàn bộ giao diện, route và nội dung
đều bằng tiếng Việt. Xây bằng Next.js App Router (thư mục `src/app`), TypeScript, Tailwind CSS v4,
Prisma ORM với SQLite. Không có hệ thống đăng nhập người dùng; giỏ hàng được định danh theo trình
duyệt qua cookie.

## Lệnh thường dùng

```bash
npm install              # cài dependency
npm run dev               # chạy dev server (Next.js, cổng mặc định 3000)
npm run build              # build production
npm run start               # chạy server đã build
npm run lint                # eslint (dùng eslint-config-next)
npm run seed                 # XÓA TOÀN BỘ dữ liệu (Category, Product, Cart, Order...) rồi seed lại dữ liệu mẫu
npx prisma migrate dev --name <ten>   # tạo & áp dụng migration sau khi sửa prisma/schema.prisma
npx prisma studio            # xem/sửa dữ liệu SQLite bằng giao diện trình duyệt
```

Chưa có bộ test tự động (không có Jest/Vitest) trong dự án.

Database SQLite là file `prisma/dev.db`, cấu hình qua biến `DATABASE_URL` trong `.env`
(không commit `.env`, đã có trong `.gitignore`). File `.env` còn có `ADMIN_PASSWORD` — mật khẩu
đăng nhập trang quản trị `/quan-tri` (xem mục kiến trúc bên dưới).

## Kiến trúc tổng quan

- **Phiên bản Next.js 16.3.1 (rất mới, có breaking changes so với dữ liệu huấn luyện)** — trước khi
  sửa code liên quan tới API/quy ước của Next.js, đọc tài liệu trong `node_modules/next/dist/docs/`
  (chi tiết xem `@AGENTS.md`, file này được `next dev` tự sinh lại nên đừng xóa dòng import ở trên).
- **Prisma cố định ở v6** (không phải v7 mới nhất) — Prisma 7 đổi cách khai báo `datasource url` và
  cần driver adapter phức tạp hơn, nên dự án hạ về v6 để dùng cú pháp `url = env("DATABASE_URL")`
  quen thuộc trong `prisma/schema.prisma`. Cân nhắc kỹ trước khi nâng cấp Prisma.
- **Client Prisma singleton**: `src/lib/prisma.ts` (tránh tạo nhiều instance khi hot-reload).
- **Giỏ hàng theo cookie, không có tài khoản người dùng**: `src/middleware.ts` gán cookie `cart_token`
  (httpOnly) cho mọi request chưa có cookie này. `src/lib/cart.ts` (`getCart`) dùng token đó để
  `upsert` một bản ghi `Cart` trong DB — đây là cách duy nhất xác định "giỏ hàng của ai".
- **Server Actions thay vì API routes**: các thao tác thay đổi dữ liệu (thêm/sửa/xóa giỏ hàng, đặt
  hàng) nằm trong `src/app/actions/cart.ts` và `src/app/actions/checkout.ts` (đánh dấu `"use server"`).
  Sau khi thêm/sửa giỏ hàng, các action gọi `revalidatePath("/", "layout")` để `Header` (Server
  Component async đọc lại giỏ hàng + danh mục ở mọi request) cập nhật số lượng hiển thị.
- **Không có state management phía client** — `Header.tsx` và `Footer.tsx` là async Server Component
  truy vấn Prisma trực tiếp (danh mục, giỏ hàng) mỗi lần render; các phần tương tác (thêm vào giỏ,
  đổi số lượng) là Client Component nhỏ gọi thẳng Server Action rồi dựa vào `revalidatePath`/React
  `useTransition` để cập nhật UI, không có Redux/Zustand/Context store riêng.
- **Checkout chỉ là demo, không tích hợp cổng thanh toán thật**: `placeOrderAction` trong
  `src/app/actions/checkout.ts` lưu thẳng đơn hàng vào bảng `Order`/`OrderItem` rồi chuyển hướng tới
  trang xác nhận — không thu thập hay xử lý thông tin thẻ/thanh toán thật.
- **Route tiếng Việt**: `/danh-muc/[slug]` (danh mục), `/san-pham/[slug]` (chi tiết sản phẩm),
  `/gio-hang` (giỏ hàng), `/thanh-toan` (checkout, dùng `useActionState` trong
  `CheckoutForm.tsx`), `/dat-hang-thanh-cong/[orderNumber]` (xác nhận đơn), `/tim-kiem?q=` (tìm kiếm
  theo tên/SKU/mô tả/brandFit bằng Prisma `contains`), `/quan-tri` + `/quan-tri/don-hang[/...]`
  (đăng nhập & quản trị đơn hàng, xem mục bảo vệ bằng mật khẩu bên dưới).
- **Ảnh sản phẩm là ảnh stock thật hotlink từ Pexels, theo DANH MỤC chứ không theo từng SKU**:
  `prisma/seed.ts` có hàm `pexelsUrl(photoId)` dựng URL `images.pexels.com` từ `photoId` khai báo
  trên mỗi `CategorySeed`; mọi sản phẩm trong cùng danh mục dùng chung một URL ảnh với `Category`
  cha (không có ảnh chụp thật riêng cho từng SKU giả định — không tồn tại). Ảnh không được tải về
  và lưu trong repo, chỉ hotlink trực tiếp tới CDN của Pexels (Pexels License: dùng thương mại tự
  do, không cần ghi nguồn, nhưng phụ thuộc Pexels còn duy trì các photoId này).
  **Ràng buộc bắt buộc khi đổi/thêm `photoId`**: đã từng chọn nhầm ảnh chainsaw thật lộ rõ logo
  Stihl/Husqvarna khắc trên thanh dẫn hướng — phải tự kiểm tra bằng mắt (mở URL ảnh trong Browser
  pane, không chỉ đọc mô tả text) để chắc chắn KHÔNG có logo/tên thương hiệu máy cưa xích nào lộ ra
  trước khi dùng, vì site đang mang thương hiệu riêng "Husaki". Vì ảnh là URL ngoài, các component
  ảnh (`ProductCard`, `CategoryTile`, `CartLineItem`, trang chi tiết sản phẩm/danh mục) cố tình dùng
  thẻ `<img>` thường thay vì `next/image` (không cần khai báo `images.remotePatterns` trong
  `next.config.ts`) — cảnh báo ESLint `no-img-element` ở các file này là có chủ đích, không cần sửa.
- **Trang quản trị `/quan-tri` bảo vệ bằng mật khẩu đơn giản (không phải hệ thống tài khoản)**:
  `src/lib/adminAuth.ts` so khớp cookie `admin_auth` (httpOnly) với SHA-256 của biến môi trường
  `ADMIN_PASSWORD`; đăng nhập/đăng xuất là Server Action trong `src/app/actions/admin.ts`
  (`adminLoginAction`, `adminLogoutAction`). `/quan-tri/don-hang` (danh sách) và
  `/quan-tri/don-hang/[orderNumber]` (chi tiết) đều tự gọi `isAdminAuthenticated()` và `redirect`
  về `/quan-tri` nếu chưa đăng nhập — đây là cơ chế bảo vệ duy nhất, **mọi trang quản trị mới phải
  tự kiểm tra lại `isAdminAuthenticated()`**, không có middleware/layout nào gác chung. Đổi trạng
  thái đơn hàng qua `updateOrderStatusAction` (component `OrderStatusSelect.tsx`) cũng tự kiểm tra
  quyền bên trong action, không dựa vào việc trang đã render được.
- **Màu thương hiệu định nghĩa qua Tailwind v4 `@theme inline`** trong `src/app/globals.css`
  (`--color-brand`, `--color-brand-dark`, `--color-header`) — dùng class Tailwind tương ứng
  (`bg-brand`, `text-brand`, `bg-header`...) thay vì mã hex cứng.
- **Schema dữ liệu** (`prisma/schema.prisma`): `Category` 1—n `Product`; `Cart` (khóa theo `token`)
  1—n `CartItem` tham chiếu `Product`; `Order` 1—n `OrderItem` là bản sao (snapshot) tên/giá sản phẩm
  tại thời điểm đặt hàng, không phụ thuộc dữ liệu `Product` thay đổi sau này.
