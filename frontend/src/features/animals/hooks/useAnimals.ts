"use client";

import { useEffect, useState } from "react";

import type { Animal, AnimalInput } from "../types/animal";

import { getAnimals, createAnimal, updateAnimal, deleteAnimal } from "../services/animalService";

export function useAnimals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAnimals()
      .then(setAnimals)
      .catch(() => setError("Erro ao carregar animais."))
      .finally(() => setLoading(false));
  }, []);

  async function add(input: AnimalInput) {
    const animal = await createAnimal(input);

    setAnimals((current) => [...current, animal]);
  }

  async function update(id: string, input: AnimalInput) {
    const updated = await updateAnimal(id, input);

    setAnimals((current) => current.map((animal) => (animal.id === id ? updated : animal)));
  }

  async function remove(id: string) {
    await deleteAnimal(id);

    setAnimals((current) => current.filter((animal) => animal.id !== id));
  }

  return {
    animals,
    loading,
    error,
    add,
    update,
    remove,
  };
}
