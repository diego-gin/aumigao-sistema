import Link from "next/link";

import { navigationLinks } from "./navigation";

import styles from "./MobileMenu.module.css";


interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <nav
      id="mobile-navigation"
      className={styles.menuPanel}
      data-open={open}
      aria-label="Navegação mobile"
      inert={!open}
    >
      <ul className={styles.links}>
        {navigationLinks.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} onClick={onClose}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}