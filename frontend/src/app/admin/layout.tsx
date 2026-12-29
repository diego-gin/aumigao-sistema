import AdminSidebar from "@/components/layout/admin/AdminSidebar";
import AdminHeader from "@/components/layout/admin/AdminHeader";
import styles from "@/components/layout/admin/AdminLayout.module.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <AdminSidebar />

      <div className={styles.content}>
        <AdminHeader />

        <main className={styles.main}>
          {children}
        </main>
      </div>
    </div>
  );
}