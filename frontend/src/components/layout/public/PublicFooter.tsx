import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer>
      <span>Instituto Aumigão</span>

      <nav aria-label="Navegação do rodapé">
        <Link href="/sobre">Sobre</Link>
        <Link href="/contato">Contato</Link>
        <Link href="/login">Acesso administrativo</Link>
      </nav>
    </footer>
  );
}