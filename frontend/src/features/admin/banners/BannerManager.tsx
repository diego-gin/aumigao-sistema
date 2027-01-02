"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from "@dnd-kit/sortable";

import { useBanners } from "@/hooks/useBanners";

import ImageUpload from "@/components/images/ImageUpload";

import BannerItem from "./BannerItem";

import styles from "./BannerManager.module.css";


export default function BannerManager() {
  const {
    banners,
    loading,
    error,
    addBanners,
    changeVisibility,
    removeBanner,
    reorder,
  } = useBanners();

  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  async function handleAction(action: () => Promise<void>) {
    if (saving) return;

    setSaving(true);
    setActionError(null);

    try {
      await action();
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Não foi possível concluir a operação."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleUpload(files: File[]) {
    if (files.length === 0) return;

    void handleAction(() => addBanners(files));
  }

  function handleVisibility(id: number, active: boolean) {
    void handleAction(() => changeVisibility(id, active));
  }

  function handleRemove(id: number) {
    if (saving) return;

    if (!window.confirm("Deseja excluir este banner?")) return;

    void handleAction(() => removeBanner(id));
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (saving || !over || active.id === over.id) return;

    const oldIndex = banners.findIndex((banner) => banner.id === active.id);
    const newIndex = banners.findIndex((banner) => banner.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    const ordered = arrayMove(banners, oldIndex, newIndex);
    const ids = ordered.map((banner) => banner.id);

    void handleAction(() => reorder(ids));
  }

  if (loading) return <p>Carregando banners...</p>;

  if (error) return <p role="alert">{error}</p>;

  return (
    <div className={styles.manager}>
      <ImageUpload onSelect={handleUpload} disabled={saving} />

      <p className={styles.hint}>
        Proporção recomendada: 3.5:1 (1920 × 549 px).
      </p>

      {saving && <p role="status">Salvando alterações...</p>}

      {actionError && <p role="alert">{actionError}</p>}

      {banners.length === 0 ? (
        <p>Nenhum banner cadastrado.</p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={banners.map((banner) => banner.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className={styles.list}>
              {banners.map((banner) => (
                <BannerItem
                  key={banner.id}
                  banner={banner}
                  disabled={saving}
                  onVisibilityChange={handleVisibility}
                  onRemove={handleRemove}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}