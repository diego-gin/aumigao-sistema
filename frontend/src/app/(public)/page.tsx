import Link from "next/link";
import HeroCarousel, { type HeroBanner } from "@/components/hero/HeroCarousel";
import styles from "./page.module.scss";

const HERO_SETTINGS = {
  ctaEnabled: false,
};

const banners: HeroBanner[] = [
  {
    id: 1,
    imageUrl: "/images/banners/banner-01.webp",
    alt: "Banner institucional",
    cta: {
      title: "Conheça o Instituto Aumigão",
      description: "Conheça nossa história e nosso trabalho.",
      buttonLabel: "Sobre nós",
      buttonUrl: "/sobre",
      mobileBackground: "#50ad98",
    },
  },
  {
    id: 2,
    imageUrl: "/images/banners/banner-02.webp",
    alt: "Campanha de adoção",
    cta: {
      title: "Transforme uma vida",
      description: "Encontre seu novo companheiro.",
      buttonLabel: "Adote",
      buttonUrl: "/adote",
      mobileBackground: "#50ad98",
    },
  },
  {
    id: 3,
    imageUrl: "/images/banners/banner-03.webp",
    alt: "Campanha de doações",
    cta: {
      title: "Ajude nossa causa",
      description: "Contribua com a proteção dos animais.",
      buttonLabel: "Doe",
      buttonUrl: "/doacoes",
      mobileBackground: "#50ad98",
    },
  },
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <HeroCarousel
          banners={banners}
          ctaEnabled={HERO_SETTINGS.ctaEnabled}
        />
      </section>

      <section className={styles.intro}>
        <h1>Instituto Aumigão</h1>
        <p>
          Transformando vidas através da proteção e da adoção
          responsável de animais.
        </p>
      </section>

      <section className={styles.actions} aria-label="Como ajudar">
        <Link href="/doacoes" className={styles.actionCard}>
          <h2>Faça uma doação</h2>
          <p>Contribua com nossa causa.</p>
        </Link>

        <Link href="/adote" className={styles.actionCard}>
          <h2>Adote</h2>
          <p>Encontre seu novo companheiro.</p>
        </Link>

        <Link href="/voluntariado" className={styles.actionCard}>
          <h2>Seja voluntário</h2>
          <p>Faça parte dessa transformação.</p>
        </Link>
      </section>

      <section className={styles.about} aria-label="Conheça o Instituto">
        <Link href="/sobre" className={styles.aboutCard}>
          <h2>Sobre nós</h2>
          <p>Conheça nossa história.</p>
        </Link>

        <Link href="/instituto" className={styles.aboutCard}>
          <h2>O Instituto</h2>
          <p>Conheça nosso trabalho.</p>
        </Link>
      </section>

      <section className={styles.contact}>
        <h2>Entre em contato</h2>
        <Link href="/contato">Fale conosco</Link>
      </section>

      <section className={styles.supporters}>
        <h2>Apoiadores e parceiros</h2>
        <p>
          Agradecemos a todos que contribuem com nossa causa.
        </p>
      </section>
    </div>
  );
}