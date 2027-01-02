import Link from "next/link";


export default function AdminSidebar() {
  return (
    <aside>
      <h2>Aumigão</h2>

      <nav aria-label="Navegação administrativa">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/animais">Animais</Link>
        <Link href="/admin/banners">Banners</Link>
      </nav>
    </aside>
  );
}