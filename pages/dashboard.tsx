import { getAdminLayout } from "@/layout/adminLayout";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import type { NextPageWithLayout } from "@/types";

const Dashboard: NextPageWithLayout = () => {
  useAuthGuard();

  return <p>Dashboard</p>;
};

Dashboard.getLayout = getAdminLayout({
  title: "Dashboard",
  description: "Dashboard",
});

export default Dashboard;
