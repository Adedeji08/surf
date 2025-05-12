import React from "react";
import { LogoIcon } from "../assets/icon";

// Enhanced Card component with props similar to your example
interface CardProps {
  children: React.ReactNode;
  sx?: React.CSSProperties;
  classNames?: string;
  showCard?: boolean;
  style?: React.CSSProperties;
  title?: string;
  subtitle?: string;
}

export function Card(props: CardProps) {
  const {
    classNames = "",
    sx,
    children,
    showCard = false,
    style = {},
    title,
    subtitle,
  } = props;

  const combinedStyle: React.CSSProperties = {
    ...sx,
    ...style,
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-50 relative overflow-hidden"
      style={{
        background: `radial-gradient(circle at top left, #e0e7ff, transparent 30%), 
                   radial-gradient(circle at bottom right, #c7d2fe, transparent 30%)`,
      }}
    >
      <LogoIcon />

      <div
        style={combinedStyle}
        className={`rounded-[12px] bg-white md:w-[500px] md:mx-auto w-[92%] shadow-xl border-t-[4px] border-[#3730A3] ${classNames}`}
      >
        {title && (
          <h2 className="text-[16px] text-[#2B2B2B] lg:text-xl font-semibold text-center mt-6">
            {title}
          </h2>
        )}

        {subtitle && (
          <span className="text-[12px] block lg:text-sm text-gray-500 text-center mt-1">
            {subtitle}
          </span>
        )}

        <div className="p-4 md:px-8">{children}</div>
      </div>
    </div>
  );
}
