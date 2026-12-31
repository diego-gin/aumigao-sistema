export type AnimalSpecies = "DOG" | "CAT" | "OTHER";

export type AnimalSex = "MALE" | "FEMALE";

export type AnimalSize = "SMALL" | "MEDIUM" | "LARGE";

export type AnimalStatus = "AVAILABLE" | "PENDING" | "ADOPTED";

export interface Animal {
  id: number;
  name: string;
  species: AnimalSpecies;
  breed: string | null;
  sex: AnimalSex;
  age_months: number;
  size: AnimalSize;
  description: string;
  image_urls: string[];
  neutered: boolean | null;
  vaccinated: boolean | null;
  special_needs: string | null;
  status: AnimalStatus;
  created_at: string;
  updated_at: string;
}

export type AnimalInput = Omit<Animal, "id" | "created_at" | "updated_at">;
