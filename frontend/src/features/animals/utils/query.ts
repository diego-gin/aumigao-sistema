import type { Animal } from "../types/animal";
import type { AnimalFilters } from "../types/filters";

export function filterAndSortAnimals(animals: Animal[], filters: AnimalFilters): Animal[] {
  const search = filters.search.trim().toLowerCase();

  const filtered = animals.filter((animal) => {
    const matchesSearch = animal.name.toLowerCase().includes(search);

    const matchesSpecies = !filters.species || animal.species === filters.species;

    const matchesSex = !filters.sex || animal.sex === filters.sex;

    const matchesSize = !filters.size || animal.size === filters.size;

    const matchesStatus = !filters.status || animal.status === filters.status;

    const matchesMinAge = filters.minAge === null || animal.age_months >= filters.minAge;

    const matchesMaxAge = filters.maxAge === null || animal.age_months <= filters.maxAge;

    return (
      matchesSearch && matchesSpecies && matchesSex && matchesSize && matchesStatus && matchesMinAge && matchesMaxAge
    );
  });

  return filtered.sort((a, b) => {
    switch (filters.sort) {
      case "NAME_ASC":
        return a.name.localeCompare(b.name, "pt-BR");

      case "NAME_DESC":
        return b.name.localeCompare(a.name, "pt-BR");

      case "AGE_ASC":
        return a.age_months - b.age_months;

      case "AGE_DESC":
        return b.age_months - a.age_months;

      case "CREATED_DESC":
        return Date.parse(b.created_at) - Date.parse(a.created_at);

      case "UPDATED_DESC":
        return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    }
  });
}
