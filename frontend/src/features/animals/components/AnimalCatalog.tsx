"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useAnimals } from "../hooks/useAnimals";
import type { Animal } from "../types/animal";
import AnimalCard from "./AnimalCard";
import styles from "./AnimalCatalog.module.css";

const CATALOG_SETTINGS = {
  rows: 2,
  desktopBreakpoint: 1024,
  tabletBreakpoint: 640,
};

function getColumnCount(width: number): number {
  if (width >= CATALOG_SETTINGS.desktopBreakpoint) return 4;
  if (width >= CATALOG_SETTINGS.tabletBreakpoint) return 3;

  return 2;
}

function paginateAnimals(animals: Animal[], pageSize: number): Animal[][] {
  const pages: Animal[][] = [];

  for (let index = 0; index < animals.length; index += pageSize) {
    pages.push(animals.slice(index, index + pageSize));
  }

  return pages;
}

interface CatalogCarouselProps {
  animals: Animal[];
}

function CatalogCarousel({ animals }: CatalogCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: false,
    slidesToScroll: 1,
    duration: 30,
  });

  const [columns, setColumns] = useState(4);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const pageSize = columns * CATALOG_SETTINGS.rows;
  const pages = paginateAnimals(animals, pageSize);

  useEffect(() => {
    if (!emblaApi) return;

    const viewport = emblaApi.rootNode();

    const observer = new ResizeObserver(() => {
      setColumns(getColumnCount(viewport.clientWidth));
    });

    observer.observe(viewport);

    function synchronize() {
      if (!emblaApi) return;

      setSelectedIndex(emblaApi.selectedScrollSnap());
    }

    synchronize();

    emblaApi.on("select", synchronize);
    emblaApi.on("reInit", synchronize);

    return () => {
      observer.disconnect();
      emblaApi.off("select", synchronize);
      emblaApi.off("reInit", synchronize);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.reInit({ startIndex: 0 });
  }, [emblaApi, columns, animals.length]);

  return (
    <div className={styles.catalog}>
      <div ref={emblaRef} className={styles.viewport}>
        <div className={styles.track}>
          {pages.map((page, index) => (
            <div
              key={index}
              className={styles.page}
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
              {page.map((animal) => (
                <AnimalCard key={animal.id} animal={animal} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {pages.length > 1 && (
        <nav className={styles.pagination} aria-label="Paginação do catálogo">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={selectedIndex === 0}
            aria-label="Página anterior"
          >
            ←
          </button>

          <span>
            {selectedIndex + 1} / {pages.length}
          </span>

          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={selectedIndex >= pages.length - 1}
            aria-label="Próxima página"
          >
            →
          </button>
        </nav>
      )}
    </div>
  );
}

export default function AnimalCatalog() {
  const { animals, loading, error } = useAnimals();

  if (loading) return <p>Carregando animais...</p>;
  if (error) return <p>{error}</p>;

  const availableAnimals = animals.filter(
    (animal) => animal.status === "AVAILABLE",
  );

  if (!availableAnimals.length) {
    return <p>Nenhum animal disponível para adoção no momento.</p>;
  }

  return <CatalogCarousel animals={availableAnimals} />;
}