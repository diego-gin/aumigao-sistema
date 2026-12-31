import type { Animal } from "../types/animal";
import { sizeLabels } from "../utils/labels";

interface AnimalCharacteristicsProps {
  animal: Animal;
}

export default function AnimalCharacteristics({ animal }: AnimalCharacteristicsProps) {
  return (
    <section>
      <div>
        <span>Porte</span>
        <p>{sizeLabels[animal.size]}</p>
      </div>

      {animal.vaccinated !== null && (
        <div>
          <span>Vacinação</span>
          <p>{animal.vaccinated ? "Vacinado" : "Não vacinado"}</p>
        </div>
      )}

      {animal.neutered !== null && (
        <div>
          <span>Castração</span>
          <p>{animal.neutered ? "Castrado" : "Não castrado"}</p>
        </div>
      )}

      {animal.special_needs && (
        <div>
          <span>Necessidades especiais</span>
          <p>{animal.special_needs}</p>
        </div>
      )}
    </section>
  );
}