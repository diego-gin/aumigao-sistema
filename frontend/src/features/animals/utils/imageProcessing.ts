const IMAGE_SETTINGS = {
  maxWidth: 1920,
  maxHeight: 1440,
  format: "image/webp",
  quality: 0.85,
} as const;

function calculateDimensions(width: number, height: number) {
  const scale = Math.min(IMAGE_SETTINGS.maxWidth / width, IMAGE_SETTINGS.maxHeight / height, 1);

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export async function normalizeImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);

  try {
    const dimensions = calculateDimensions(bitmap.width, bitmap.height);

    const canvas = document.createElement("canvas");

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Não foi possível processar a imagem.");
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.drawImage(bitmap, 0, 0, dimensions.width, dimensions.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (!result || result.type !== IMAGE_SETTINGS.format) {
            reject(new Error("Não foi possível converter a imagem para WebP."));
            return;
          }

          resolve(result);
        },
        IMAGE_SETTINGS.format,
        IMAGE_SETTINGS.quality,
      );
    });

    const name = file.name.replace(/\.[^.]+$/, "");

    return new File([blob], `${name}.webp`, {
      type: IMAGE_SETTINGS.format,
    });
  } finally {
    bitmap.close();
  }
}
