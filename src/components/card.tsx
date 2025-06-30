import React from "react";
import { LogoIcon } from "../assets/icon";
import { Link } from "react-router-dom";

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
      <Link to={"/signin"}>
        <LogoIcon />
      </Link>

      <div
        style={combinedStyle}
        className={`rounded-[12px] bg-white md:w-[500px] md:mx-auto w-[92%] shadow-xl border-t-[4px] border-[#3730A3] ${classNames}`}
      >
        {title && (
          <h2 className="text-[24px] text-[#1E293B] text-center font-semibold mt-5">
            {title}
          </h2>
        )}

        {subtitle && (
          <span className="block md:text-[14px] mt-1 text-[#4B5563] text-[12px] text-center">
            {subtitle}
          </span>
        )}

        <div className="p-4 md:px-8">{children}</div>
      </div>
    </div>
  );
}
