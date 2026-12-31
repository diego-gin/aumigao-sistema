"use client";

import { useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useImageUrl } from "../../hooks/useImageUrl";
import { getCoverImage } from "../../utils/images";
import type { EditableImage } from "../../types/images";
import styles from "./AnimalGallery.module.css";

interface AnimalGalleryProps {
  images: string[];
  name: string;
}

interface GalleryImageProps {
  reference: string;
  alt: string;
}

function GalleryImage({ reference, alt }: GalleryImageProps) {
  const image = useMemo<EditableImage>(
    () => ({ id: reference, status: "existing", reference }),
    [reference],
  );

  const { url, error } = useImageUrl(image);
  const [failed, setFailed] = useState(false);

  const source = error || failed || !url ? getCoverImage([]) : url;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={source}
      alt={alt}
      className={styles.image}
      onError={() => setFailed(true)}
      draggable={false}
    />
  );
}

export default function AnimalGallery({ images, name }: AnimalGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    loop: false,
    dragFree: false,
    slidesToScroll: 1,
    duration: 30,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const photographs = images.length ? images : [getCoverImage([])];

  useEffect(() => {
    if (!emblaApi) return;

    function synchronize() {
      if (!emblaApi) return;

      setSelectedIndex(emblaApi.selectedScrollSnap());
      setSnapCount(emblaApi.scrollSnapList().length);
    }

    synchronize();

    emblaApi.on("select", synchronize);
    emblaApi.on("reInit", synchronize);

    return () => {
      emblaApi.off("select", synchronize);
      emblaApi.off("reInit", synchronize);
    };
  }, [emblaApi]);

  return (
    <section className={styles.gallery} aria-label={`Fotografias de ${name}`}>
      <div className={styles.viewer}>
        <div ref={emblaRef} className={styles.viewport}>
          <div className={styles.track}>
            {photographs.map((reference, index) => (
              <div key={`${reference}-${index}`} className={styles.slide}>
                <GalleryImage
                  reference={reference}
                  alt={`Fotografia ${index + 1} de ${name}`}
                />
              </div>
            ))}
          </div>
        </div>

        {snapCount > 1 && (
          <>
            <button
              type="button"
              className={styles.previous}
              onClick={() => emblaApi?.scrollPrev()}
              disabled={selectedIndex === 0}
              aria-label="Fotografia anterior"
            >
              ←
            </button>

            <button
              type="button"
              className={styles.next}
              onClick={() => emblaApi?.scrollNext()}
              disabled={selectedIndex === snapCount - 1}
              aria-label="Próxima fotografia"
            >
              →
            </button>
          </>
        )}
      </div>

      {snapCount > 1 && (
        <div className={styles.indicators}>
          {Array.from({ length: snapCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={styles.indicator}
              aria-label={`Selecionar posição ${index + 1}`}
              aria-pressed={selectedIndex === index}
              onClick={() => emblaApi?.scrollTo(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
}