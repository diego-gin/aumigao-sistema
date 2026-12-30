import { uploadImage, deleteImage } from "./imageService";
import { normalizeImage } from "../utils/imageProcessing";
import type { EditableImage } from "../types/images";

export async function persistImages(images: EditableImage[]) {
  const references: string[] = [];
  const uploaded: string[] = [];

  try {
    for (const image of images) {
      if (image.status === "existing") {
        references.push(image.reference);
        continue;
      }

      const normalized = await normalizeImage(image.file);
      const reference = await uploadImage(normalized);

      uploaded.push(reference);
      references.push(reference);
    }

    return { references, uploaded };
  } catch (error) {
    await discardImages(uploaded);

    throw error;
  }
}

export async function discardImages(references: string[]): Promise<void> {
  const results = await Promise.allSettled(references.map(deleteImage));

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Erro ao remover fotografia:", result.reason);
    }
  }
}
