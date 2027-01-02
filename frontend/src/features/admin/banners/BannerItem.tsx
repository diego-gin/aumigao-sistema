"use client";

import { useMemo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { useImageUrl } from "@/hooks/useImageUrl";
import type { Banner } from "@/types/banner";
import type { EditableImage } from "@/types/images";

import styles from "./BannerManager.module.css";


interface BannerItemProps {
  banner: Banner;
  disabled: boolean;
  onVisibilityChange: (id: number, active: boolean) => void;
  onRemove: (id: number) => void;
}

export default function BannerItem({
  banner,
  disabled,
  onVisibilityChange,
  onRemove,
}: BannerItemProps) {
  const image = useMemo<EditableImage>(
    () => ({
      id: String(banner.id),
      status: "existing",
      reference: banner.image_url,
    }),
    [banner.id, banner.image_url]
  );

  const { url, error } = useImageUrl(image);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: banner.id,
    disabled,
  });

  const sortableStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      className={styles.item}
      data-dragging={isDragging}
      style={sortableStyle}
    >
      <button
        type="button"
        className={styles.dragHandle}
        disabled={disabled}
        {...attributes}
        {...listeners}
        aria-label="Reordenar banner"
      >
        ⠿
      </button>

      <div
        className={styles.thumbnail}
        data-active={banner.active}
        style={{
          backgroundImage: url && !error ? `url("${url}")` : undefined,
        }}
        role="img"
        aria-label={banner.alt || "Banner"}
      >
        {error && <span>Imagem indisponível</span>}
      </div>

      <div className={styles.actions}>
        <label className={styles.visibility}>
          <input
            type="checkbox"
            checked={banner.active}
            disabled={disabled}
            onChange={(event) =>
              onVisibilityChange(banner.id, event.target.checked)
            }
          />
          Exibir
        </label>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onRemove(banner.id)}
        >
          Excluir
        </button>
      </div>
    </li>
  );
}