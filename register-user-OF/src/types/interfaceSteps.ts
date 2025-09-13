export interface StepsdataProps {
  onNext: () => void;
}

export type previewImage = {
  image: string | null;
  onRemove: () => void;
}

export type buttonPhoto ={
  onTakePhoto: () => void;
  onUploadClick: () => void;
  capturedImage: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}