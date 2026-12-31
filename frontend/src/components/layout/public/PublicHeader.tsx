import Link from "next/link";

export default function PublicHeader() {
  return (
    <header>
      <Link href="/">Instituto Aumigão</Link>

      <nav aria-label="Navegação principal">
        <Link href="/">Início</Link>
        <Link href="/adote">Adote</Link>
        <Link href="/sobre">Sobre</Link>
        <Link href="/contato">Contato</Link>
      </nav>
    </header>
  );
}