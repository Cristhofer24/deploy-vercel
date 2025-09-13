import ReloadIcon from "@/icons/icons-react/RelaodIcon";
import TakePhotoIcon from "@/icons/icons-react/TakePhotoIcon";
import UploadDataIcon from "@/icons/icons-react/UploadData";
import type { buttonPhoto } from "@/types/interfaceSteps";


export default function photoButtons({  onTakePhoto,
    onUploadClick,
    capturedImage,
    fileInputRef,
    onFileChange,}:buttonPhoto) {

      
  return (
    <div className="flex flex-wrap justify-center gap-6">
    <button
      onClick={onTakePhoto}
      className="bg-greenSpark text-white p-3 rounded-full hover:bg-green-600 transition-colors"
      aria-label="Tomar foto"
    >
      {capturedImage ? (
        <ReloadIcon className="w-6 h-6 text-white" />
      ) : (
        <TakePhotoIcon className="w-6 h-6 text-white" />
      )}
    </button>

    <button
      onClick={onUploadClick}
      className="bg-vibrantBlue text-white p-3 rounded-full hover:bg-blue-700 transition-colors"
      aria-label="Subir imagen"
    >
      <UploadDataIcon className="w-6 h-6 text-white" />
    </button>

    <input
      type="file"
      accept="image/*"
      ref={fileInputRef}
      onChange={onFileChange}
      className="hidden"
    />
  </div>
  
  )
}

