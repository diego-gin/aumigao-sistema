"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import type { Animal, AnimalInput } from "@/types/animal";
import ImageManager from "@/components/images/ImageManager";
import type { EditableImage } from "@/types/images";
import { persistImages, discardImages } from "@/services/imagePersistence";


interface AnimalFormProps {
  animal?: Animal;
  onSubmit: (input: AnimalInput) => Promise<void>;
  onCancel: () => void;
}

const emptyAnimal: AnimalInput = {
  name: "",
  species: "DOG",
  breed: null,
  sex: "MALE",
  age_months: 0,
  size: "MEDIUM",
  description: "",
  image_urls: [],
  neutered: null,
  vaccinated: null,
  special_needs: null,
  status: "AVAILABLE",
};

export default function AnimalForm({ animal, onSubmit, onCancel }: AnimalFormProps) {
  const [form, setForm] = useState<AnimalInput>(() => {
    if (!animal) {
      return { ...emptyAnimal };
    }

    return {
      name: animal.name,
      species: animal.species,
      breed: animal.breed,
      sex: animal.sex,
      age_months: animal.age_months,
      size: animal.size,
      description: animal.description,
      image_urls: animal.image_urls,
      neutered: animal.neutered,
      vaccinated: animal.vaccinated,
      special_needs: animal.special_needs,
      status: animal.status,
    };
  });

  const [images, setImages] = useState<EditableImage[]>(() =>
    (animal?.image_urls ?? []).map((reference, index) => ({
      id: `existing-${index}`,
      status: "existing",
      reference,
    })),
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField<K extends keyof AnimalInput>(field: K, value: AnimalInput[K]) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

    if (!form.name.trim()) {
      setError("Informe o nome do animal.");
      return;
    }

    setSaving(true);
    setError("");

    let uploadedImages: string[] = [];

    try {
      const { references, uploaded } = await persistImages(images);

      uploadedImages = uploaded;

      const input: AnimalInput = {
        ...form,
        name: form.name.trim(),
        image_urls: references,
      };

      await onSubmit(input);

      const originalImages = animal?.image_urls ?? [];

      const removedImages = originalImages.filter(
        (reference) => !references.includes(reference),
      );

      await discardImages(removedImages);
    } catch (error) {
      await discardImages(uploadedImages);

      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o animal.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{animal ? "Editar animal" : "Cadastrar animal"}</h2>

      <fieldset disabled={saving}>
        <label>
          Nome
          <input required value={form.name} onChange={(e) => updateField("name", e.target.value)} />
        </label>

        <label>
          Espécie
          <select value={form.species} onChange={(e) => updateField("species", e.target.value as AnimalInput["species"])}>
            <option value="DOG">Cachorro</option>
            <option value="CAT">Gato</option>
            <option value="OTHER">Outro</option>
          </select>
        </label>

        <label>
          Raça
          <input value={form.breed ?? ""} onChange={(e) => updateField("breed", e.target.value || null)} />
        </label>

        <label>
          Sexo
          <select value={form.sex} onChange={(e) => updateField("sex", e.target.value as AnimalInput["sex"])}>
            <option value="MALE">Macho</option>
            <option value="FEMALE">Fêmea</option>
          </select>
        </label>

        <label>
          Idade em meses
          <input
            type="number"
            required
            min={0}
            step={1}
            value={form.age_months}
            onChange={(e) => updateField("age_months", e.target.valueAsNumber)}
          />
        </label>

        <label>
          Porte
          <select value={form.size} onChange={(e) => updateField("size", e.target.value as AnimalInput["size"])}>
            <option value="SMALL">Pequeno</option>
            <option value="MEDIUM">Médio</option>
            <option value="LARGE">Grande</option>
          </select>
        </label>

        <label>
          Descrição
          <textarea value={form.description} onChange={(e) => updateField("description", e.target.value)} />
        </label>

        <label>
          Castrado
          <select
            value={String(form.neutered)}
            onChange={(e) => updateField("neutered", e.target.value === "null" ? null : e.target.value === "true")}
          >
            <option value="null">Não informado</option>
            <option value="true">Sim</option>
            <option value="false">Não</option>
          </select>
        </label>

        <label>
          Vacinado
          <select
            value={String(form.vaccinated)}
            onChange={(e) => updateField("vaccinated", e.target.value === "null" ? null : e.target.value === "true")}
          >
            <option value="null">Não informado</option>
            <option value="true">Sim</option>
            <option value="false">Não</option>
          </select>
        </label>

        <label>
          Necessidades especiais
          <textarea
            value={form.special_needs ?? ""}
            onChange={(e) => updateField("special_needs", e.target.value || null)}
          />
        </label>

        <label>
          Status
          <select value={form.status} onChange={(e) => updateField("status", e.target.value as AnimalInput["status"])}>
            <option value="AVAILABLE">Disponível</option>
            <option value="PENDING">Em processo de adoção</option>
            <option value="ADOPTED">Adotado</option>
          </select>
        </label>

        {error && <p role="alert">{error}</p>}

        <ImageManager
          images={images}
          onChange={setImages}
          disabled={saving}
        />

        <button type="button" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>

        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar"}
        </button>
      </fieldset>
    </form>
  );
}
