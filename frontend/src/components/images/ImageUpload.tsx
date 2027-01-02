"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";


interface ImageUploadProps {
  onSelect: (files: File[]) => void;
  disabled?: boolean;
}

export default function ImageUpload({ onSelect, disabled = false }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  function handleFiles(files: File[]) {
    if (disabled || !files.length) return;

    setError("");

    const images = files.filter((file) => file.type.startsWith("image/"));

    if (images.length !== files.length) {
      setError("Selecione apenas arquivos de imagem.");
      return;
    }

    onSelect(images);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    handleFiles(files);
  }

  function handleDragOver(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();

    if (disabled) return;

    setDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);

    const files = Array.from(event.dataTransfer.files);

    handleFiles(files);
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        disabled={disabled}
        onChange={handleChange}
      />

      <button
        type="button"
        disabled={disabled}
        data-dragging={dragging && !disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {dragging && !disabled ? "Solte as imagens aqui" : "Clique ou arraste imagens"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}