import { pageSEO } from "@/lib/seo";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata = pageSEO("admin");

export default function AdminPage() {
  return <AdminDashboard />;
}
