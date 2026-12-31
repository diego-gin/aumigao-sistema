"use client";

import AnimalCard from "./AnimalCard";
import { useAnimals } from "../hooks/useAnimals";
import styles from "./AnimalCatalog.module.css";

export default function AnimalCatalog() {
  const { animals, loading, error } = useAnimals();

  const availableAnimals = animals.filter(
    (animal) => animal.status === "AVAILABLE",
  );

  if (loading) {
    return <p>Carregando animais...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!availableAnimals.length) {
    return <p>Nenhum animal disponível para adoção no momento.</p>;
  }

  return (
    <div className={styles.catalog}>
      {availableAnimals.map((animal) => (
        <AnimalCard key={animal.id} animal={animal} />
      ))}
    </div>
  );
}