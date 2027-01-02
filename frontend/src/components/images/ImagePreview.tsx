"use client";

import { useEffect, useRef } from "react";

import { useImageUrl } from "@/hooks/useImageUrl";
import type { EditableImage } from "@/types/images";

import styles from "./ImagePreview.module.css";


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
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.content}>
        {error ? (
          <p>Imagem indisponível.</p>
        ) : url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={url}
            alt="Fotografia ampliada"
            className={styles.image}
          />
        ) : (
          <p>Carregando...</p>
        )}

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Fechar visualização"
        >
          ×
        </button>
      </div>
    </dialog>
  );
}