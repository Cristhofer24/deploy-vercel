interface Options {
    value: string;
    label: string;
    selected?: boolean;
  }
  
  interface RenderFloatingSelectProps {
    options: { value: string; label: string; selected: boolean }[];
    children: React.ReactNode;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  }
  
  const RenderFloatingSelect: React.FC<RenderFloatingSelectProps> = ({ options, children, value, onChange }) => {
    return (
      <div className="relative">
        <select
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          value={value}
          onChange={onChange}
        >
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label className="absolute left-2 -top-2 bg-white px-1 text-sm text-gray-600">
          {children}
        </label>
      </div>
    );
  };
  
  export default RenderFloatingSelect;