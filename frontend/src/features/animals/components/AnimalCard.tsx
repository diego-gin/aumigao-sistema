"use client";

import Link from "next/link";
import { getAnimalUrl } from "../utils/urls";
import { useMemo } from "react";
import { useImageUrl } from "../hooks/useImageUrl";
import { getCoverImage } from "../utils/images";
import { formatAge } from "../utils/format";
import type { Animal } from "../types/animal";
import type { EditableImage } from "../types/images";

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
          role="img"
          aria-label={`Fotografia de ${animal.name}`}
          style={{
            width: "100%",
            aspectRatio: "4 / 3",
            backgroundImage: `url("${error || !url ? getCoverImage([]) : url}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <h2>{animal.name}</h2>

        <p>{formatAge(animal.age_months)}</p>
      </Link>
    </article>
  );
}