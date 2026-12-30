export interface ExistingImage {
  id: string;
  status: "existing";
  reference: string;
}

export interface PendingImage {
  id: string;
  status: "pending";
  file: File;
}

export type EditableImage = ExistingImage | PendingImage;
