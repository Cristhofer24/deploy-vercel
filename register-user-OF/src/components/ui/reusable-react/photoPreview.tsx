import CloseIcon from "@/icons/icons-react/closeIcon";
import ImageIcon from "@/icons/icons-react/imageIcon";
import type { previewImage } from "@/types/interfaceSteps";

export default function photoPreview({image,onRemove,}:previewImage) {
  return image ? (
    <div className="relative w-64 h-64">
      <img
        src={image}
        alt="Captured"
        className="w-full h-full object-cover rounded-lg shadow-md"
      />
      <button
        onClick={onRemove}
        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
      >
        <CloseIcon className="w-5 h-5" />
      </button>
    </div>
  ) : (
    <div className="w-64 h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
      <ImageIcon className="text-quantumGrey w-16 h-16" />
    </div>
  );
}

