"use client";

import Link from "next/link";

import { speciesLabels, sexLabels } from "@/utils/labels";
import type { Animal } from "@/types/animal";

import { formatAge } from "./format";
import AnimalCharacteristics from "./AnimalCharacteristics";
import AnimalGallery from "./AnimalGallery";

import styles from "./AnimalDetails.module.css";


interface AnimalDetailsProps {
  animal: Animal;
}

export default function AnimalDetails({ animal }: AnimalDetailsProps) {
  return (
    <article>
      <Link href="/adote">Voltar para adoção</Link>

      <h1>{animal.name}</h1>

      <AnimalGallery
        key={animal.id}
        images={animal.image_urls}
        name={animal.name}
      />

      <dl>
        <div>
          <dt>Sexo</dt>
          <dd>{sexLabels[animal.sex]}</dd>
        </div>

        <div>
          <dt>Tipo</dt>
          <dd>{speciesLabels[animal.species]}</dd>
        </div>

        <div>
          <dt>Idade</dt>
          <dd>{formatAge(animal.age_months)}</dd>
        </div>

        <div>
          <dt>Raça</dt>
          <dd>{animal.breed || "Não informada"}</dd>
        </div>
      </dl>

      <section>
        <h2>{animal.name}</h2>
        <p className={styles.description}>{animal.description}</p>
        <p style={{ whiteSpace: "pre-wrap" }}>{animal.description}</p>
      </section>

      <AnimalCharacteristics animal={animal} />

      <button type="button" disabled>
        Pergunte sobre {animal.name}
      </button>
    </article>
  );
}