const ANIMAL_PLACEHOLDER = "/images/placeholders/animal.svg";

export function getCoverImage(images: string[]): string {
  return images[0] ?? ANIMAL_PLACEHOLDER;
}
