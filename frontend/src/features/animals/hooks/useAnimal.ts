"use client";

import { useEffect, useState } from "react";
import { getAnimalById } from "../services/animalService";
import type { Animal } from "../types/animal";

export function useAnimal(id: number) {
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getAnimalById(id)
      .then((animal) => {
        if (active) setAnimal(animal);
      })
      .catch(() => {
        if (active) setError("Não foi possível carregar o animal.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return { animal, loading, error };
}
