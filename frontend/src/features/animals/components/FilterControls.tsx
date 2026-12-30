import type { AnimalFilters as Filters } from "../types/filters";

interface FilterControlsProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

export default function FilterControls({ filters, onChange, onReset }: FilterControlsProps) {
  return (
    <div>
      <input
        type="search"
        aria-label="Buscar animal"
        placeholder="Buscar por nome"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />

      <select
        aria-label="Espécie"
        value={filters.species}
        onChange={(event) =>
          onChange({
            ...filters,
            species: event.target.value as Filters["species"],
          })
        }
      >
        <option value="">Todas as espécies</option>
        <option value="DOG">Cachorros</option>
        <option value="CAT">Gatos</option>
        <option value="OTHER">Outros</option>
      </select>

      <select
        aria-label="Sexo"
        value={filters.sex}
        onChange={(event) =>
          onChange({
            ...filters,
            sex: event.target.value as Filters["sex"],
          })
        }
      >
        <option value="">Todos os sexos</option>
        <option value="MALE">Macho</option>
        <option value="FEMALE">Fêmea</option>
      </select>

      <select
        aria-label="Porte"
        value={filters.size}
        onChange={(event) =>
          onChange({
            ...filters,
            size: event.target.value as Filters["size"],
          })
        }
      >
        <option value="">Todos os portes</option>
        <option value="SMALL">Pequeno</option>
        <option value="MEDIUM">Médio</option>
        <option value="LARGE">Grande</option>
      </select>

      <select
        aria-label="Status"
        value={filters.status}
        onChange={(event) =>
          onChange({
            ...filters,
            status: event.target.value as Filters["status"],
          })
        }
      >
        <option value="">Todos os status</option>
        <option value="AVAILABLE">Disponível</option>
        <option value="PENDING">Em processo de adoção</option>
        <option value="ADOPTED">Adotado</option>
      </select>

      <input
        type="number"
        min={0}
        aria-label="Idade mínima em meses"
        placeholder="Idade mínima"
        value={filters.minAge ?? ""}
        onChange={(event) =>
          onChange({
            ...filters,
            minAge: event.target.value === "" ? null : event.target.valueAsNumber,
          })
        }
      />

      <input
        type="number"
        min={0}
        aria-label="Idade máxima em meses"
        placeholder="Idade máxima"
        value={filters.maxAge ?? ""}
        onChange={(event) =>
          onChange({
            ...filters,
            maxAge: event.target.value === "" ? null : event.target.valueAsNumber,
          })
        }
      />

      <select
        aria-label="Ordenação"
        value={filters.sort}
        onChange={(event) =>
          onChange({
            ...filters,
            sort: event.target.value as Filters["sort"],
          })
        }
      >
        <option value="NAME_ASC">Nome: A–Z</option>
        <option value="NAME_DESC">Nome: Z–A</option>
        <option value="AGE_ASC">Mais jovens</option>
        <option value="AGE_DESC">Mais velhos</option>
        <option value="CREATED_DESC">Cadastro recente</option>
        <option value="UPDATED_DESC">Atualização recente</option>
      </select>

      <button type="button" onClick={onReset}>
        Limpar filtros
      </button>
    </div>
  );
}
