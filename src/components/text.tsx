import { ReactNode } from "react";

export function SectionTitle({
  children,
  size = "text-[14px] text-[#111827] md:text-2xl",
}: {
  children: ReactNode;
  size?: string;
}) {
  return <h2 className={`${size} font-semibold`}>{children}</h2>;
}

export function Subtitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[#4a4a4a] font-medium text-[12px] md:text-base">{children}</h3>
  );
}