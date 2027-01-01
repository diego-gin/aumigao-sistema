import type { AnimalSpecies, AnimalSex, AnimalSize, AnimalStatus } from "@/types/animal";

export type AnimalSort = "NAME_ASC" | "NAME_DESC" | "AGE_ASC" | "AGE_DESC" | "CREATED_DESC" | "UPDATED_DESC";

export interface AnimalFilters {
  search: string;
  species: AnimalSpecies | "";
  sex: AnimalSex | "";
  size: AnimalSize | "";
  status: AnimalStatus | "";
  minAge: number | null;
  maxAge: number | null;
  sort: AnimalSort;
}

export const defaultFilters: AnimalFilters = {
  search: "",
  species: "",
  sex: "",
  size: "",
  status: "",
  minAge: null,
  maxAge: null,
  sort: "NAME_ASC",
};
