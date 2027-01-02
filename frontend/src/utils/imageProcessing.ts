export interface ImageSettings {
  maxWidth: number;
  maxHeight?: number;
  minRatio?: number;
  maxRatio?: number;
  format: string;
  quality: number;
}

export const ANIMAL_IMAGE_SETTINGS: ImageSettings = {
  maxWidth: 1920,
  maxHeight: 1920,
  minRatio: 9 / 16,
  maxRatio: 16 / 9,
  format: "image/webp",
  quality: 0.85,
};

export const BANNER_IMAGE_SETTINGS: ImageSettings = {
  maxWidth: 1920,
  format: "image/webp",
  quality: 0.85,
};

function calculateCrop(width: number, height: number, settings: ImageSettings) {
  const ratio = width / height;

  let cropWidth = width;
  let cropHeight = height;

  if (settings.maxRatio !== undefined && ratio > settings.maxRatio) {
    cropWidth = height * settings.maxRatio;
  }

  if (settings.minRatio !== undefined && ratio < settings.minRatio) {
    cropHeight = width / settings.minRatio;
  }

  return {
    x: (width - cropWidth) / 2,
    y: (height - cropHeight) / 2,
    width: cropWidth,
    height: cropHeight,
  };
}

function calculateDimensions(width: number, height: number, settings: ImageSettings) {
  const widthScale = settings.maxWidth / width;
  const heightScale = settings.maxHeight !== undefined ? settings.maxHeight / height : 1;

  const scale = Math.min(widthScale, heightScale, 1);

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export async function normalizeImage(file: File, settings: ImageSettings = ANIMAL_IMAGE_SETTINGS): Promise<File> {
  const bitmap = await createImageBitmap(file);

  try {
    const crop = calculateCrop(bitmap.width, bitmap.height, settings);
    const dimensions = calculateDimensions(crop.width, crop.height, settings);

    const canvas = document.createElement("canvas");

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Não foi possível processar a fotografia.");
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.drawImage(bitmap, crop.x, crop.y, crop.width, crop.height, 0, 0, dimensions.width, dimensions.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.type !== settings.format) {
            reject(new Error("Não foi possível converter a fotografia."));
            return;
          }

          resolve(blob);
        },
        settings.format,
        settings.quality,
      );
    });

    const name = file.name.replace(/\.[^.]+$/, "");

    return new File([blob], `${name}.webp`, {
      type: settings.format,
    });
  } finally {
    bitmap.close();
  }
}
