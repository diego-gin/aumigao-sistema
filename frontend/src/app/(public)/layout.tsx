import PublicHeader from "@/components/layout/public/PublicHeader";
import PublicFooter from "@/components/layout/public/PublicFooter";
import styles from "@/components/layout/public/PublicLayout.module.css";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.layout}>
      <PublicHeader />

      <main className={styles.main}>
        {children}
      </main>

      <PublicFooter />
    </div>
  );
}