import AdminLayout from "@/layout/adminLayout";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export default function Dashboard() {
  useAuthGuard();

  return (
    <AdminLayout layoutProps={{
      title: "Dashboard",
      description: "Dashboard",
    }}>
      <p>Dashboard</p>
    </AdminLayout>
  );
}
