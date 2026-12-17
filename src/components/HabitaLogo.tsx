import React from "react";

interface HabitaLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  className?: string;
}

export function HabitaLogo({
  variant = "dark",
  size = "md",
  iconOnly = false,
  className = "",
}: HabitaLogoProps) {
  const strokeColor = variant === "light" ? "#FAF9F6" : "#141414";
  const textColor = variant === "light" ? "text-[#FAF9F6]" : "text-[#141414]";
  const subTextColor = variant === "light" ? "text-[#D6D3CD]" : "text-[#3F3F46]";

  const dims =
    size === "sm"
      ? { iconH: 38, habita: "text-[18px]", studio: "text-[10px]", gap: "gap-2.5" }
      : size === "lg"
      ? { iconH: 64, habita: "text-[32px]", studio: "text-[16px]", gap: "gap-4" }
      : { iconH: 46, habita: "text-[22px]", studio: "text-[11.5px]", gap: "gap-3" };

  return (
    <span className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
      <svg
        height={dims.iconH}
        viewBox="0 0 84 166"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Marco izquierdo superior */}
        <polygon
          points="12,10 48,38 48,104 12,128"
          stroke={strokeColor}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeMiterlimit="4"
        />
        {/* Marco superior derecho */}
        <polygon
          points="34,16 72,44 72,114 34,142"
          stroke={strokeColor}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeMiterlimit="4"
        />
        {/* Marco inferior central */}
        <polygon
          points="24,68 58,44 58,156 24,132"
          stroke={strokeColor}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeMiterlimit="4"
        />
      </svg>

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-light tracking-[0.07em] uppercase ${dims.habita} ${textColor}`}
          >
            HABITA
          </span>
          <span
            className={`font-display font-light tracking-[0.2em] uppercase mt-0.5 ${dims.studio} ${subTextColor}`}
          >
            STUDIO
          </span>
        </span>
      )}
    </span>
  );
}
