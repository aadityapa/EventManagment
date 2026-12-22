import { pageSEO } from "@/lib/seo";
import { ClientDashboard } from "@/components/dashboard/client-dashboard";

export const metadata = pageSEO("dashboard");

export default function DashboardPage() {
  return <ClientDashboard />;
}
