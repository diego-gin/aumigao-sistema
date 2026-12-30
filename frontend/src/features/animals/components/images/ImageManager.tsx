"use client";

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
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

import { useState } from "react";
import ImagePreview from "./ImagePreview";
import ImageUpload from "./ImageUpload";
import ImageThumbnail from "./ImageThumbnail";
import type { EditableImage, PendingImage } from "../../types/images";

interface ImageManagerProps {
  images: EditableImage[];
  onChange: (images: EditableImage[]) => void;
  disabled?: boolean;
}

export default function ImageManager({
  images,
  onChange,
  disabled = false,
}: ImageManagerProps) {
  const [previewImage, setPreviewImage] = useState<EditableImage | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleSelect(files: File[]) {
    if (disabled) return;

    const newImages: PendingImage[] = files.map((file) => ({
      id: crypto.randomUUID(),
      status: "pending",
      file,
    }));

    onChange([...images, ...newImages]);
  }

  function handleRemove(id: string) {
    if (disabled) return;

    const remainingImages = images.filter((image) => image.id !== id);

    onChange(remainingImages);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (disabled) return;

    if (!over || active.id === over.id) return;

    const oldIndex = images.findIndex((image) => image.id === active.id);
    const newIndex = images.findIndex((image) => image.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    const reorderedImages = arrayMove(images, oldIndex, newIndex);

    onChange(reorderedImages);
  }

  return (
    <section>
      <h3>Fotografias</h3>

      <ImageUpload onSelect={handleSelect} />

      <p>{images.length} fotografia(s)</p>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={images.map((image) => image.id)} strategy={rectSortingStrategy}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {images.map((image, index) => (
              <ImageThumbnail
                key={image.id}
                image={image}
                index={index}
                disabled={disabled}
                onRemove={() => handleRemove(image.id)}
                onPreview={() => setPreviewImage(image)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {previewImage && (
        <ImagePreview
          image={previewImage}
          onClose={() => setPreviewImage(null)}
        />
      )}
    </section>
  );
}