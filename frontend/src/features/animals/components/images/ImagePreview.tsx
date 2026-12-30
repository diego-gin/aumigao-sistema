"use client";

import { useEffect, useRef } from "react";
import { useImageUrl } from "../../hooks/useImageUrl";
import type { EditableImage } from "../../types/images";

interface ImagePreviewProps {
  image: EditableImage;
  onClose: () => void;
}

export default function ImagePreview({ image, onClose }: ImagePreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { url, error } = useImageUrl(image);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      style={{
        padding: 0,
        border: "none",
        background: "transparent",
        maxWidth: "90vw",
        maxHeight: "90dvh",
      }}
    >
      <div style={{ position: "relative" }}>
        {error ? (
          <p>Imagem indisponível.</p>
        ) : url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={url}
            alt="Fotografia ampliada"
            style={{
              display: "block",
              maxWidth: "90vw",
              maxHeight: "85dvh",
              objectFit: "contain",
            }}
          />
        ) : (
          <p>Carregando...</p>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          style={{
            position: "absolute",
            top: 8,
            right: 8,
          }}
        >
          ×
        </button>
      </div>
    </dialog>
  );
}