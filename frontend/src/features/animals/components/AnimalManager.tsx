"use client";

import { useState } from "react";

import FilterControls from "./FilterControls";
import AnimalTable from "./AnimalTable";
import AnimalForm from "./AnimalForm";

import { useAnimals } from "../hooks/useAnimals";
import type { Animal, AnimalInput } from "../types/animal";
import { defaultFilters } from "../types/filters";
import { filterAndSortAnimals } from "../utils/query";

export default function AnimalManager() {
  const {
    animals,
    loading,
    error,
    add,
    update,
    remove,
  } = useAnimals();

  const [filters, setFilters] = useState(defaultFilters);
  const [formOpen, setFormOpen] = useState(false);
  const [selectedAnimal, setSelectedAnimal] =
    useState<Animal | undefined>();

  const [actionError, setActionError] = useState("");

  const filteredAnimals = filterAndSortAnimals(animals, filters);

  function openCreate() {
    setSelectedAnimal(undefined);
    setFormOpen(true);
  }

  function openEdit(animal: Animal) {
    setSelectedAnimal(animal);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setSelectedAnimal(undefined);
  }

  async function handleSave(input: AnimalInput) {
    if (selectedAnimal) {
      await update(selectedAnimal.id, input);
    } else {
      await add(input);
    }

    closeForm();
  }

  async function handleDelete(animal: Animal) {
    const confirmed = window.confirm(
      `Deseja realmente excluir ${animal.name}?`,
    );

    if (!confirmed) {
      return;
    }

    setActionError("");

    try {
      await remove(animal.id);
    } catch {
      setActionError("Não foi possível excluir o animal.");
    }
  }

  if (loading) {
    return <p>Carregando animais...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <>
      {formOpen ? (
        <AnimalForm
          key={selectedAnimal?.id ?? "new"}
          animal={selectedAnimal}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      ) : (
        <>
          <button type="button" onClick={openCreate}>
            Cadastrar animal
          </button>

          <FilterControls
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />

          <p aria-live="polite">
            {filteredAnimals.length} de {animals.length} animais
          </p>

          {actionError && <p role="alert">{actionError}</p>}

          {filteredAnimals.length > 0 ? (
            <AnimalTable
              animals={filteredAnimals}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ) : (
            <p>Nenhum animal encontrado.</p>
          )}
        </>
      )}
    </>
  );
}