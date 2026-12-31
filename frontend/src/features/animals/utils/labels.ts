import type { AnimalSpecies, AnimalSex, AnimalSize } from "../types/animal";

export const speciesLabels: Record<AnimalSpecies, string> = {
  DOG: "Cão",
  CAT: "Gato",
  OTHER: "Outro",
};

export const sexLabels: Record<AnimalSex, string> = {
  MALE: "Macho",
  FEMALE: "Fêmea",
};

export const sizeLabels: Record<AnimalSize, string> = {
  SMALL: "Pequeno",
  MEDIUM: "Médio",
  LARGE: "Grande",
};
