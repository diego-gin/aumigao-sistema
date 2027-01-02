"use client";

import { useMemo } from "react";
import Link from "next/link";

import { useImageUrl } from "@/hooks/useImageUrl";
import { getCoverImage } from "@/utils/images";
import type { Animal } from "@/types/animal";
import type { EditableImage } from "@/types/images";

import { getAnimalUrl } from "./urls";
import { formatAge } from "./format";

import styles from "./AnimalCard.module.css";


interface AnimalCardProps {
  animal: Animal;
}

export default function AnimalCard({ animal }: AnimalCardProps) {
  const cover = getCoverImage(animal.image_urls);

  const image = useMemo<EditableImage>(
    () => ({
      id: String(animal.id),
      status: "existing",
      reference: cover,
    }),
    [animal.id, cover],
  );

  const { url, error } = useImageUrl(image);

  return (
    <article>
      <Link href={getAnimalUrl(animal)}>
        <div
          className={styles.image}
          role="img"
          aria-label={`Fotografia de ${animal.name}`}
          style={{
            backgroundImage: `url("${error || !url ? getCoverImage([]) : url}")`,
          }}
        />

        <h2>{animal.name}</h2>

        <p>{formatAge(animal.age_months)}</p>
      </Link>
    </article>
  );
}