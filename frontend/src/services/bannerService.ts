import { BANNER_IMAGE_SETTINGS } from "@/utils/imageProcessing";
import type { Banner } from "@/types/banner";
import type { EditableImage } from "@/types/images";

import { persistImages, discardImages } from "./imagePersistence";

const STORAGE_KEY = "aumigao_banners";

export async function getBanners(): Promise<Banner[]> {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  const banners: Banner[] = stored ? JSON.parse(stored) : [];

  return banners.sort((a, b) => a.position - b.position);
}

function saveBanners(banners: Banner[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(banners));
}

export async function createBanners(files: File[]): Promise<Banner[]> {
  const images: EditableImage[] = files.map((file) => ({
    id: crypto.randomUUID(),
    status: "pending",
    file,
  }));

  const { references, uploaded } = await persistImages(images, BANNER_IMAGE_SETTINGS);

  try {
    const banners = await getBanners();
    const nextId = Math.max(0, ...banners.map((banner) => banner.id)) + 1;

    const newBanners: Banner[] = references.map((reference, index) => ({
      id: nextId + index,
      image_url: reference,
      alt: "",
      active: true,
      position: banners.length + index,
    }));

    const updated = [...banners, ...newBanners];

    saveBanners(updated);

    return updated;
  } catch (error) {
    await discardImages(uploaded);
    throw error;
  }
}

export async function setBannerActive(id: number, active: boolean): Promise<Banner[]> {
  const banners = await getBanners();

  if (!banners.some((banner) => banner.id === id)) {
    throw new Error("Banner não encontrado.");
  }

  const updated = banners.map((banner) => (banner.id === id ? { ...banner, active } : banner));

  saveBanners(updated);

  return updated;
}

export async function deleteBanner(id: number): Promise<Banner[]> {
  const banners = await getBanners();
  const banner = banners.find((item) => item.id === id);

  if (!banner) {
    throw new Error("Banner não encontrado.");
  }

  const updated = banners.filter((item) => item.id !== id).map((item, position) => ({ ...item, position }));

  saveBanners(updated);

  await discardImages([banner.image_url]);

  return updated;
}

export async function reorderBanners(ids: number[]): Promise<Banner[]> {
  const banners = await getBanners();

  if (ids.length !== banners.length || new Set(ids).size !== banners.length) {
    throw new Error("Ordenação inválida.");
  }

  const updated = ids.map((id, position) => {
    const banner = banners.find((item) => item.id === id);

    if (!banner) {
      throw new Error("Banner não encontrado.");
    }

    return { ...banner, position };
  });

  saveBanners(updated);

  return updated;
}
