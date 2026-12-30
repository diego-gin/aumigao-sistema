import { openDB } from "idb";

const DATABASE_NAME = "aumigao_images";
const STORE_NAME = "images";

function getDatabase() {
  return openDB(DATABASE_NAME, 1, {
    upgrade(db) {
      db.createObjectStore(STORE_NAME);
    },
  });
}

export async function uploadImage(file: File): Promise<string> {
  const db = await getDatabase();
  const id = crypto.randomUUID();

  await db.put(STORE_NAME, file, id);

  return `local-image:${id}`;
}

export async function getImageUrl(reference: string): Promise<string> {
  if (!reference.startsWith("local-image:")) {
    return reference;
  }

  const db = await getDatabase();
  const id = reference.replace("local-image:", "");
  const file = await db.get(STORE_NAME, id);

  if (!file) {
    throw new Error("Imagem não encontrada.");
  }

  return URL.createObjectURL(file);
}

export async function deleteImage(reference: string): Promise<void> {
  if (!reference.startsWith("local-image:")) {
    return;
  }

  const db = await getDatabase();
  const id = reference.replace("local-image:", "");

  await db.delete(STORE_NAME, id);
}
