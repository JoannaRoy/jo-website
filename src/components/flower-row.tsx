import type React from "react";

interface FlowerRowProps {
  count?: number;
  colours?: string[];
  centerColour?: string;
  size?: "sm" | "md" | "lg";
  variant?: "fill" | "outline";
  className?: string;
}

export const FlowerRow: React.FC<FlowerRowProps> = ({
  count = 15,
  colours = ["#c34832", "#82b0d4", "#05a870", "#f6b838", "#fedcf4"],
  centerColour = "#fffdee",
  size = "md",
  variant = "fill",
  className = "",
}) => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const displayCount = isMobile ? Math.min(count, 8) : count;

  const sizeClasses = {
    sm: "w-6 h-6 md:w-8 md:h-8",
    md: "w-8 h-8 md:w-12 md:h-12",
    lg: "w-12 h-12 md:w-16 md:h-16",
  };

  return (
    <div className={`flex justify-between items-center w-full py-8 md:py-12 px-4 ${className}`}>
      {Array.from({ length: displayCount }).map((_, index) => {
        const colour = colours[index % colours.length];
        const outline = variant === "outline";
        return (
          <svg
            key={`${index}-${colour}`}
            className={`${sizeClasses[size]} shrink-0`}
            viewBox={outline ? "0 0 100 100" : "0 0 300 300"}
            aria-hidden="true"
            style={{
              fill: outline ? "none" : colour,
              stroke: outline ? colour : undefined,
              strokeWidth: outline ? 6 : undefined,
            }}
          >
            <circle cx="50" cy="20" r="20" />
            <circle cx="20" cy="40" r="20" />
            <circle cx="80" cy="40" r="20" />
            <circle cx="30" cy="75" r="20" />
            <circle cx="70" cy="75" r="20" />
            <circle cx="50" cy="50" r="15" fill={outline ? "none" : centerColour} />
          </svg>
        );
      })}
    </div>
  );
};
