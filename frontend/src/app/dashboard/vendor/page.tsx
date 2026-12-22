import { pageSEO } from "@/lib/seo";
import { VendorDashboard } from "@/components/dashboard/vendor-dashboard";

export const metadata = pageSEO("vendorDashboard");

export default function VendorDashboardPage() {
  return <VendorDashboard />;
}
