"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { useImageUrl } from "@/hooks/useImageUrl";
import type { EditableImage } from "@/types/images";

import styles from "./ImageThumbnail.module.css";


interface ImageThumbnailProps {
  image: EditableImage;
  index: number;
  onRemove: () => void;
  onPreview: () => void;
  disabled?: boolean;
}

export default function ImageThumbnail({
  image,
  index,
  onRemove,
  onPreview,
  disabled = false,
}: ImageThumbnailProps) {
  const { url, error } = useImageUrl(image);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: image.id,
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      className={styles.thumbnail}
      data-dragging={isDragging}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <button
        type="button"
        className={styles.image}
        disabled={disabled}
        {...attributes}
        {...listeners}
        aria-label={`Visualizar ou mover fotografia ${index + 1}`}
        onClick={() => {
          if (!isDragging && url && !error) {
            onPreview();
          }
        }}
        style={{
          backgroundImage: url ? `url("${url}")` : undefined,
        }}
      >
        {error ? (
          <span>Imagem indisponível</span>
        ) : !url ? (
          <span>Carregando...</span>
        ) : null}
      </button>

      <button
        type="button"
        className={styles.removeButton}
        disabled={disabled}
        onClick={onRemove}
        aria-label={`Remover fotografia ${index + 1}`}
      >
        ×
      </button>

      {index === 0 && <span>Capa</span>}
    </div>
  );
}