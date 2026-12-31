"use client";

import Link from "next/link";
import AnimalCharacteristics from "./AnimalCharacteristics";
import AnimalGallery from "./images/AnimalGallery";
import { speciesLabels, sexLabels } from "../utils/labels";
import { formatAge } from "../utils/format";
import type { Animal } from "../types/animal";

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
        <p style={{ whiteSpace: "pre-wrap" }}>{animal.description}</p>
      </section>

      <AnimalCharacteristics animal={animal} />

      <button type="button" disabled>
        Pergunte sobre {animal.name}
      </button>
    </article>
  );
}