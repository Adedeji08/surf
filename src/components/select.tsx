import { useState, useEffect } from "react";
import { Subtitle } from "./text";
// import Icon, { IconName } from "../assets/icons/icons";

interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SelectProps {
  label?: string;
  name: string;
  options: Option[];
  className?: string;
  onChange: (selectedValue: string) => void; // Pass the value to the parent
  value?: string; // Current selected value (string)
  displayValue?: (value: string) => string; // Function to display the selected value
  error?: string;
  message?: string;
}

export default function Select({
  label,
  options,
  className,
  name,
  onChange,
  value,
  displayValue,
  error,
  message,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || "");
  const [selectedLabel, setSelectedLabel] = useState("");

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleOptionClick = (option: Option) => {
    setSelectedValue(option.value);
    setSelectedLabel(option.label);
    onChange(option.value); // Pass the value to the parent
    setIsOpen(false);
  };

  useEffect(() => {
    const selected = options.find((option) => option.value === value);
    setSelectedValue(value || "");
    setSelectedLabel(selected?.label || "");
  }, [value, options]);

  // Use displayValue to determine what to display
  const displayedValue = displayValue
    ? displayValue(value || "")
    : selectedLabel;

  return (
    <div className={`relative flex flex-col gap-2 md:gap-3 ${className}`}>
      <Subtitle>{label}</Subtitle>

      <div className="relative">
        <div
          onClick={toggleDropdown}
          className={`text-field w-full h-[40px] px-4 flex justify-between items-center bg-[#fff] border border-[#E5E7EB]  pl-5 rounded-md cursor-pointer`}
        >
          <span className="text-[12px] md:text-[14px] text-[#98A2B3] flex items-center gap-2">
            {displayedValue || "Select"}
          </span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 9L12 15L18 9"
              stroke="#94A3B8"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        {isOpen && (
          <ul className="absolute z-10 w-full bg-white border border-[#E5E7EB] py-3 rounded-md max-h-40 overflow-y-auto text-[12px] md:text-[12px]">
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => handleOptionClick(option)}
                className="flex items-center py-2 px-5 hover:bg-gray-200 cursor-pointer gap-2"
              >
                {/* {option.icon &&
                  (typeof option.icon === "string" ? (
                    <Icon name={option.icon as IconName} className='w-4 h-4' />
                  ) : (
                    <span className='w-4 h-4 flex items-center'>
                      {option.icon}
                    </span>
                  ))} */}

                {option.label}
              </li>
            ))}

            {message && (
              <div className="mt-1 text-sm text-[#667085] border-t border-gray-300 py-5 px-8">
                {message}
              </div>
            )}
          </ul>
        )}
      </div>

      {error && (
        <span className="error-text text-[#FF0101] text-[14px]">{error}</span>
      )}
    </div>
  );
}
