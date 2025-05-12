import classNames from "classnames";
import {
  ChangeEvent,
  ClipboardEvent,
  forwardRef,
  HTMLInputTypeAttribute,
  useState,
  useEffect,
} from "react";
// import { Subtitle } from "./text";
// import NewIcon, { IconName } from "../assets/icons/new-icons";

interface InputProps {
  label?: string;
  placeholder?: string;
  className?: string;
  type?: HTMLInputTypeAttribute;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onPaste?: (event: ClipboardEvent<HTMLInputElement>) => void;
  name?: string;
  value?: string | number;
  error?: string;
  readOnly?: boolean;
  variant?: "primary" | "secondary";
  placeholderPosition?: "left" | "center";
  ref?: any;
  //   icon?: IconName;
  useOCRFont?: boolean;
  autoComplete?: string;
  required?: boolean;
  min?: number;
}

const Input = forwardRef(
  (
    {
      label,
      placeholder,
      className,
      type,
      onChange,
      onPaste,
      name,
      value,
      error,
      readOnly = false,
      variant = "primary",
      placeholderPosition = "left",
      //   icon,
      useOCRFont = false,
      autoComplete = "on",
      required = false,
      min = 0,
    }: InputProps,
    ref
  ) => {
    const [isEmpty, setIsEmpty] = useState(true);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [numberError, setNumberError] = useState(false);

    useEffect(() => {
      // Check if value is empty or 0 for number inputs
      const empty = value === undefined || value === "" || value === null;
      setIsEmpty(empty);

      if (type === "number" && !empty) {
        const numValue = Number(value);
        setNumberError(numValue <= min);
      }
    }, [value, type, min]);

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
      let inputValue = event.target.value;

      if (type === "number") {
        // Only allow numbers and decimal point
        inputValue = inputValue.replace(/[^0-9.]/g, "");

        // Validate minimum value
        if (inputValue !== "") {
          const numValue = Number(inputValue);
          setNumberError(numValue <= min);
        } else {
          setNumberError(false);
        }
      }

      setHasInteracted(true);
      setIsEmpty(inputValue.trim() === "");

      if (onChange) {
        event.target.value = inputValue;
        onChange(event);
      }
    };

    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
      const inputValue = event.target.value;
      setIsEmpty(inputValue.trim() === "");

      if (type === "number" && inputValue !== "") {
        setNumberError(Number(inputValue) <= min);
      }
    };

    const showError =
      error ||
      (required && isEmpty) ||
      (type === "number" && (numberError || value === 0));

    return (
      <div className={`flex flex-col gap-2 md:gap-1 ${className}`}>
        {label && (
          <label className="file:text-[14px] text-[#1F2937]">{label}</label>
        )}
        <div className="relative">
          <input
            ref={ref as any}
            id={label}
            placeholder={placeholder}
            className={classNames(
              "text-field w-full h-[40px] border text-[#1F2937] focus:border-[#60A5FA] focus:shadow-[#3B82F640]/25  p-4 rounded-md outline-none text-[12px] md:text-[14px]",
              {
                "text-style": useOCRFont,
                "bg-[#F9FAFB]": variant === "secondary",
                "bg-[#fff] border-[1px] primary-inputSd solid":
                  variant === "primary",
                "border-[#FF0101]": showError,
                "border-[#CBD5E1]": !showError,
                "text-left placeholder:text-left":
                  placeholderPosition === "left",
                "text-center placeholder:text-center":
                  placeholderPosition === "center",
              }
            )}
            onChange={handleInputChange}
            onBlur={handleBlur}
            value={value}
            type={type === "number" ? "text" : type}
            name={name}
            readOnly={readOnly}
            autoComplete={autoComplete}
          />
        </div>
        {showError && (
          <span className="error-text text-[#FF0101] text-[12px]">
            {type === "number" && (numberError || value === 0)
              ? `Value must be greater than ${min}`
              : error || "This field is required"}
          </span>
        )}
      </div>
    );
  }
);

export default Input;
