interface FloatingInputProps {
  id: string;
  type: string;
  children: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  min?: string;
  max?: string;
  placeholder?: string;
}

const FloatingInput: React.FC<FloatingInputProps> = ({ id, type, children, value, onChange, required, disabled, name, min, max, placeholder }) => {
  return (
    <div className="relative w-full">
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        className="peer w-full px-4 pt-5 pb-2.5 text-base sm:text-lg text-pixelBlack bg-white border-2 border-quantumGrey rounded-lg focus:outline-none focus:ring-0 focus:border-quantumGrey placeholder-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
        placeholder={placeholder || "placeholder"} 
        required={required}
        disabled={disabled}
      />
      <label
        htmlFor={id}
        className="absolute left-3 top-2 z-0 origin-[0] scale-75 transform bg-white px-1 text-sm text-gray-500 transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
          peer-focus:top-2 peer-focus:scale-75 peer-focus:text-sm peer-focus:text-gray-400 pointer-events-none
          peer-disabled:bg-gray-100"
      >
        {children}
      </label>
    </div>
  );
};

export default FloatingInput;
