import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Husaki Spares - Phụ tùng máy cưa xích",
  description:
    "Cửa hàng phụ tùng máy cưa xích: xích cưa, thanh dẫn hướng, đĩa xích, lọc gió, bugi, bộ chế hòa khí và đồ bảo hộ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
