"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useImageUrl } from "../../hooks/useImageUrl";
import type { EditableImage } from "../../types/images";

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
      style={{
        position: "relative",
        width: 120,
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 1 : 0,
        opacity: isDragging ? 0.8 : 1,
      }}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Visualizar ou mover fotografia ${index + 1}`}
        onClick={() => {
          if (!isDragging && url && !error) {
            onPreview();
          }
        }}
        style={{
          display: "block",
          width: "100%",
          aspectRatio: "1",
          padding: 0,
          backgroundImage: url ? `url("${url}")` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "none",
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
        onClick={onRemove}
        aria-label={`Remover fotografia ${index + 1}`}
        style={{
          position: "absolute",
          top: 4,
          right: 4,
        }}
      >
        ×
      </button>

      {index === 0 && <span>Capa</span>}
    </div>
  );
}