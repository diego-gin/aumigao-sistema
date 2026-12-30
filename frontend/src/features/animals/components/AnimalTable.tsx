import type {
  Animal,
  AnimalSpecies,
  AnimalStatus,
} from "../types/animal";

interface AnimalTableProps {
  animals: Animal[];
  onEdit: (animal: Animal) => void;
  onDelete: (animal: Animal) => void;
}

const speciesLabels: Record<AnimalSpecies, string> = {
  DOG: "Cachorro",
  CAT: "Gato",
  OTHER: "Outro",
};

const statusLabels: Record<AnimalStatus, string> = {
  AVAILABLE: "Disponível",
  PENDING: "Em processo de adoção",
  ADOPTED: "Adotado",
};

export default function AnimalTable({
  animals,
  onEdit,
  onDelete,
}: AnimalTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Nome</th>
          <th scope="col">Espécie</th>
          <th scope="col">Idade (meses)</th>
          <th scope="col">Status</th>
          <th scope="col">Ações</th>
        </tr>
      </thead>

      <tbody>
        {animals.map((animal) => (
          <tr key={animal.id}>
            <td>{animal.name}</td>
            <td>{speciesLabels[animal.species]}</td>
            <td>{animal.age_months}</td>
            <td>{statusLabels[animal.status]}</td>
            <td>
              <button
                type="button"
                onClick={() => onEdit(animal)}
              >
                Editar
              </button>

              <button
                type="button"
                onClick={() => onDelete(animal)}
              >
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}