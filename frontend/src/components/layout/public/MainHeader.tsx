import type { ReactNode } from "react";
import Link from "next/link";

import { FEATURES } from "@/config/features";
import { institution } from "@/config/institution";

import SearchBar from "@/components/search/SearchBar";

import PublicNavbar from "./PublicNavbar";

import styles from "./PublicHeader.module.scss";


interface MainHeaderProps {
  mobileControls: ReactNode;
}

export default function MainHeader({ mobileControls }: MainHeaderProps) {
  return (
    <header className={styles.mainHeader}>
      <Link href="/" className={styles.logo} aria-label={`${institution.name} — Página inicial`}>
        {institution.name}
      </Link>

      <div className={styles.actions}>
        {FEATURES.searchEnabled && (
          <div className={styles.search}>
            <SearchBar />
          </div>
        )}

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

      <div className={styles.navigation}>
        <PublicNavbar />
      </div>
    </header>
  );
}