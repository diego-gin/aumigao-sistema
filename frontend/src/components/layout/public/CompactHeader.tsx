import type { ReactNode } from "react";
import Link from "next/link";

import { institution } from "@/config/institution";

import PublicNavbar from "./PublicNavbar";

import styles from "./PublicHeader.module.scss";


interface CompactHeaderProps {
  visible: boolean;
  mobileControls: ReactNode;
}

export default function CompactHeader({ visible, mobileControls }: CompactHeaderProps) {
  return (
    <header
      className={styles.compactHeader}
      data-visible={visible}
      inert={!visible}
    >
      <Link href="/" className={styles.logo} aria-label={`${institution.name} — Página inicial`}>
        {institution.name}
      </Link>

      <div className={styles.navigation}>
        <PublicNavbar />
      </div>

      <div className={styles.actions}>
        <Link href="/doacoes" className={styles.donation}>
          Faça uma doação
        </Link>

        <div className={styles.socialLinks}>
          <a href={institution.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>

          <a href={institution.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>

        {mobileControls}
      </div>
    </header>
  );
}