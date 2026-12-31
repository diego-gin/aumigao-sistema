import type { Animal, AnimalSpecies } from "../types/animal";

const speciesSlugs: Record<AnimalSpecies, string> = {
  DOG: "cao",
  CAT: "gato",
  OTHER: "animal",
};

function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAnimalUrl(animal: Animal): string {
  const species = speciesSlugs[animal.species];
  const name = normalizeName(animal.name);
  const slug = name ? `${species}-${name}` : species;

  return `/adote/animal/${animal.id}/${slug}`;
}
