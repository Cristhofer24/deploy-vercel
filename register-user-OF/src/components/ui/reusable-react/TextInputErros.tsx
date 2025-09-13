import FloatingInput from "@/components/ui/reusable-react/FloatingInput";

interface TextInputWithErrorProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  error?: boolean;
  errorMessage?: string;
  type?: string;
}

export default function TextInputWithError({
  id,
  label,
  value,
  onChange,
  onBlur,
  error = false,
  errorMessage = "Este campo es obligatorio.",
  type = "text",
}: TextInputWithErrorProps) {
  return (
    <div>
      <FloatingInput
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        error={error}
      >
        {label}
      </FloatingInput>
      {error && <span className="text-red-500 text-xs">{errorMessage}</span>}
    </div>
  );
}
