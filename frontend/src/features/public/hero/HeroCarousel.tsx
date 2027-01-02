"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import HeroCTA, { type HeroCTAData } from "./HeroCTA";

import styles from "./HeroCarousel.module.css";
import responsive from "./HeroResponsive.module.scss";


const CAROUSEL_SETTINGS = {
  autoplayDelay: 6000,
  transitionDuration: 30,
};

export interface HeroBanner {
  id: number;
  imageUrl: string;
  alt: string;
  linkUrl?: string;
  cta?: HeroCTAData;
}

interface HeroCarouselProps {
  banners: HeroBanner[];
  ctaEnabled: boolean;
}

export default function HeroCarousel({ banners, ctaEnabled }: HeroCarouselProps) {
  const hasMultipleBanners = banners.length > 1;
  const showCTA = ctaEnabled && banners.every((banner) => banner.cta !== undefined);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [autoplay] = useState(() =>
    Autoplay({
      delay: CAROUSEL_SETTINGS.autoplayDelay,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: hasMultipleBanners,
      watchDrag: hasMultipleBanners,
      duration: CAROUSEL_SETTINGS.transitionDuration,
    },
    hasMultipleBanners ? [autoplay] : []
  );

  useEffect(() => {
    if (!emblaApi) return;

    function synchronize() {
      if (!emblaApi) return;
      setSelectedIndex(emblaApi.selectedScrollSnap());
    }

    synchronize();

    emblaApi.on("select", synchronize);
    emblaApi.on("reInit", synchronize);

    return () => {
      emblaApi.off("select", synchronize);
      emblaApi.off("reInit", synchronize);
    };
  }, [emblaApi]);

  if (banners.length === 0) return null;

  return (
    <div
      className={`${styles.carousel} ${responsive.carousel}`}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques"
    >
      <div className={`${styles.viewport} ${responsive.viewport}`} ref={emblaRef}>
        <div className={`${styles.track} ${responsive.track}`}>
          {banners.map((banner) => {
            const image = (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={styles.image}
                src={banner.imageUrl}
                alt={banner.alt}
                draggable={false}
              />
            );

            return (
              <div
                className={`${styles.slide} ${responsive.slide}`}
                key={banner.id}
                style={{ backgroundImage: `url("${banner.imageUrl}")` }}
              >
                <div className={`${styles.banner} ${responsive.banner}`}>
                  {banner.linkUrl ? (
                    <a href={banner.linkUrl} className={styles.bannerLink}>
                      {image}
                    </a>
                  ) : (
                    image
                  )}
                </div>

                {showCTA && banner.cta && (
                  <div className={responsive.ctaArea}>
                    <HeroCTA
                      data={banner.cta}
                      className={responsive.cta}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {hasMultipleBanners && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.previous}`}
            aria-label="Banner anterior"
            onClick={() => emblaApi?.scrollPrev()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>

          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            aria-label="Próximo banner"
            onClick={() => emblaApi?.scrollNext()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>

          <div className={styles.indicators}>
            {banners.map((banner, index) => (
              <button
                type="button"
                key={banner.id}
                className={styles.indicator}
                data-active={selectedIndex === index}
                aria-current={selectedIndex === index ? "true" : undefined}
                aria-label={`Exibir banner ${index + 1}`}
                onClick={() => emblaApi?.scrollTo(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}