import { useEffect, useRef } from "react";
import AdminLayout from "@/layout/adminLayout";
import { redirectToLogin } from "@/config/coreFunc";

export default function Dashboard() {
  const fetchRef = useRef(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    redirectToLogin();
  }, []);

  return (
    <AdminLayout layoutProps={{
      title: "Dashboard",
      description: "Dashboard",
    }}>
      <p>Dashboard</p>
    </AdminLayout>
  );
}
