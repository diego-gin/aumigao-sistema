import { mockAnimals } from "../mocks/animals";
import type { Animal, AnimalInput } from "@/types/animal";
import { discardImages } from "@/services/imagePersistence";

const STORAGE_KEY = "aumigao_mock_animals";

export async function getAnimals(): Promise<Animal[]> {
  if (typeof window === "undefined") {
    return mockAnimals;
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return mockAnimals;
  }

  return JSON.parse(stored) as Animal[];
}

export async function getAnimalById(id: number): Promise<Animal | null> {
  const animals = await getAnimals();

  return animals.find((animal) => animal.id === id) ?? null;
}

function saveAnimals(animals: Animal[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
}

export async function createAnimal(input: AnimalInput): Promise<Animal> {
  const animals = await getAnimals();
  const nextId = Math.max(0, ...animals.map((animal) => animal.id)) + 1;
  const now = new Date().toISOString();

  const animal: Animal = {
    ...input,
    id: nextId,
    created_at: now,
    updated_at: now,
  };

  saveAnimals([...animals, animal]);

  return animal;
}

export async function updateAnimal(id: number, input: AnimalInput): Promise<Animal> {
  const animals = await getAnimals();
  const current = animals.find((animal) => animal.id === id);

  if (!current) {
    throw new Error("Animal não encontrado.");
  }

  const updated: Animal = {
    ...current,
    ...input,
    updated_at: new Date().toISOString(),
  };

  const updatedAnimals = animals.map((animal) => (animal.id === id ? updated : animal));

  saveAnimals(updatedAnimals);

  return updated;
}

export async function deleteAnimal(id: number): Promise<void> {
  const animals = await getAnimals();

  const animal = animals.find((animal) => animal.id === id);

  if (!animal) {
    throw new Error("Animal não encontrado.");
  }

  const remaining = animals.filter((animal) => animal.id !== id);

  saveAnimals(remaining);

  await discardImages(animal.image_urls);
}
