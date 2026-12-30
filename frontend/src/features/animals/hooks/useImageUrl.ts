"use client";

import { useEffect, useState } from "react";
import { getImageUrl } from "../services/imageService";
import type { EditableImage } from "../types/images";

export function useImageUrl(image: EditableImage) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl = "";

    async function loadImage() {
      try {
        const resolvedUrl =
          image.status === "pending" ? URL.createObjectURL(image.file) : await getImageUrl(image.reference);

        objectUrl = resolvedUrl;

        if (active) {
          setUrl(resolvedUrl);
          setError(false);
        } else if (resolvedUrl.startsWith("blob:")) {
          URL.revokeObjectURL(resolvedUrl);
        }
      } catch {
        if (active) setError(true);
      }
    }

    void loadImage();

    return () => {
      active = false;

      if (objectUrl.startsWith("blob:")) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [image]);

  return { url, error };
}
