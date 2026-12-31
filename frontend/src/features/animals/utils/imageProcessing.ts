const IMAGE_SETTINGS = {
  maxWidth: 1920,
  maxHeight: 1920,
  minRatio: 9 / 16,
  maxRatio: 16 / 9,
  format: "image/webp",
  quality: 0.85,
};

function calculateCrop(width: number, height: number) {
  const ratio = width / height;

  let cropWidth = width;
  let cropHeight = height;

  if (ratio > IMAGE_SETTINGS.maxRatio) {
    cropWidth = height * IMAGE_SETTINGS.maxRatio;
  } else if (ratio < IMAGE_SETTINGS.minRatio) {
    cropHeight = width / IMAGE_SETTINGS.minRatio;
  }

  const x = (width - cropWidth) / 2;
  const y = (height - cropHeight) / 2;

  return {
    x,
    y,
    width: cropWidth,
    height: cropHeight,
  };
}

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
    const crop = calculateCrop(bitmap.width, bitmap.height);
    const dimensions = calculateDimensions(crop.width, crop.height);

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
          if (!blob || blob.type !== IMAGE_SETTINGS.format) {
            reject(new Error("Não foi possível converter a fotografia."));
            return;
          }

          resolve(blob);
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
