import Link from "next/link";

import { navigationLinks } from "./navigation";

import styles from "./PublicNavbar.module.css";


export default function PublicNavbar() {
  return (
    <nav className={styles.navbar} aria-label="Navegação principal">
      <ul className={styles.links}>
        {navigationLinks.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}