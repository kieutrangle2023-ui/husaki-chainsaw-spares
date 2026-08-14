import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import AdminLoginForm from "@/components/AdminLoginForm";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/quan-tri/don-hang");
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Đăng nhập quản trị</h1>
        <p className="text-sm text-gray-500 mb-5">Chỉ dành cho quản trị viên Husaki Spares.</p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
