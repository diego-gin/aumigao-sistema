"use client";

import { useEffect, useState } from "react";

import { getBanners, createBanners, setBannerActive, deleteBanner, reorderBanners } from "@/services/bannerService";
import type { Banner } from "@/types/banner";

export function useBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getBanners()
      .then((data) => {
        if (active) setBanners(data);
      })
      .catch(() => {
        if (active) setError("Não foi possível carregar os banners.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function addBanners(files: File[]) {
    const updated = await createBanners(files);
    setBanners(updated);
  }

  async function changeVisibility(id: number, active: boolean) {
    const updated = await setBannerActive(id, active);
    setBanners(updated);
  }

  async function removeBanner(id: number) {
    const updated = await deleteBanner(id);
    setBanners(updated);
  }

  async function reorder(ids: number[]) {
    const updated = await reorderBanners(ids);
    setBanners(updated);
  }

  return {
    banners,
    loading,
    error,
    addBanners,
    changeVisibility,
    removeBanner,
    reorder,
  };
}
