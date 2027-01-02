import Link from "next/link";

import { institution } from "@/config/institution";

import styles from "./PublicFooter.module.scss";


export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.institution}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            {institution.name}
          </Link>

          <div className={styles.socialLinks}>
            <a
              href={institution.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <a
              href={institution.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>

        <p>
          Organização dedicada à proteção, ao bem-estar
          e à adoção responsável de animais.
        </p>

        {institution.cnpj && <p>CNPJ: {institution.cnpj}</p>}
      </div>

      <div className={styles.legal}>
        <nav className={styles.legalLinks} aria-label="Informações legais">
          <span>Termos de uso</span>
          <span>Privacidade</span>
        </nav>

        <p>© {year} {institution.name}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}