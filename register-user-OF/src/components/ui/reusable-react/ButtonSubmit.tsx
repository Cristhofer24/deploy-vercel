type SubmitButtonProps = {
  disabled?: boolean;
  onClick?: () => void;
  label?: string;
  className?: string;
  fullWidth?: boolean;
  bgColorClass?: string;
  widthClass?: string;
};

export default function SubmitButton({
  disabled = false,
  onClick,
  label = "",
  className = "",
  fullWidth = true,
}: SubmitButtonProps) {
  return (
    <div className={`flex justify-center ${fullWidth ? "w-full max-w-md" : ""}`}>
      <button
        disabled={disabled}
        onClick={onClick}
        className={`px-6 py-2 w-full rounded-lg text-lg transition-colors bg-greenSpark text-white hover:bg-green-600  ${disabled ? "opacity-50 cursor-not-allowed" : ""
          } ${className}`}
      >
        {label}
      </button>
    </div>
  );
}
