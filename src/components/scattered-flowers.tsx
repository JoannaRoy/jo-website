import type React from "react";

interface FlowerConfig {
  size: number;
  top: string;
  left?: string;
  right?: string;
  colour: string;
  rotation: number;
}

interface ScatteredFlowersProps {
  count?: number;
  colours?: string[];
  centerColour?: string;
  opacity?: number;
  sizeRange?: { min: number; max: number };
  seed?: number;
  className?: string;
  edgeMax?: number;
  topRange?: { min: number; max: number };
}

const defaultFlowers: FlowerConfig[] = [
  { size: 48, top: "10%", left: "5%", colour: "#f9a8d4", rotation: 20 },
  { size: 32, top: "15%", right: "8%", colour:  "#93c5fd", rotation: -15 },
  { size: 56, top: "65%", left: "10%", colour: "#f87171", rotation: 45 },
  { size: 40, top: "70%", right: "12%", colour: "#fef3c7", rotation: -30 },
  { size: 28, top: "35%", left: "15%", colour: "#f9a8d4", rotation: 60 },
  { size: 44, top: "40%", right: "18%", colour:  "#93c5fd", rotation: -45 },
  { size: 36, top: "85%", left: "20%", colour: "#f87171", rotation: 15 },
  { size: 52, top: "20%", left: "25%", colour: "#fef3c7", rotation: -60 },
  { size: 30, top: "80%", right: "25%", colour: "#f9a8d4", rotation: 30 },
  { size: 46, top: "50%", left: "8%", colour:  "#93c5fd", rotation: -20 },
  { size: 34, top: "25%", right: "15%", colour: "#f87171", rotation: 50 },
  { size: 42, top: "90%", right: "8%", colour: "#fef3c7", rotation: -40 },
];

export const ScatteredFlowers: React.FC<ScatteredFlowersProps> = ({
  count = 12,
  colours = ["#f87171", "#93c5fd", "#f9a8d4"],
  centerColour = "#fef3c7",
  opacity = 0.6,
  sizeRange = { min: 40, max: 80 },
  seed = 42,
  className = "",
  edgeMax = 30,
  topRange = { min: 10, max: 90 },
}) => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const mobileCount = Math.min(count, Math.max(6, Math.round(count / 2)));
  const mobileSizeRange = { min: 24, max: 48 };

  const generateFlowers = (): FlowerConfig[] => {
    const actualCount = isMobile ? mobileCount : count;
    const actualSizeRange = isMobile ? mobileSizeRange : sizeRange;
    
    if (actualCount === 12 && !isMobile) return defaultFlowers;

    const flowers: FlowerConfig[] = [];
    const random = (index: number, salt: number) => {
      const x = Math.sin(seed + index * 12.9898 + salt * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < actualCount; i++) {
      const size = actualSizeRange.min + random(i, 1) * (actualSizeRange.max - actualSizeRange.min);
      const top = `${topRange.min + random(i, 2) * (topRange.max - topRange.min)}%`;
      const useLeft = random(i, 3) > 0.5;
      const horizontalPos = `${2 + random(i, 4) * Math.max(edgeMax - 2, 1)}%`;
      const rotation = -60 + random(i, 5) * 120;
      const colour =colours[Math.floor(random(i, 6) * colours.length)];

      flowers.push({
        size: Math.round(size),
        top,
        ...(useLeft ? { left: horizontalPos } : { right: horizontalPos }),
        colour,
        rotation: Math.round(rotation),
      });
    }

    return flowers;
  };

  const flowers = generateFlowers();

  return (
    <>
      {flowers.map(flower => (
        <svg
          key={flower.colour + flower.size + flower.top + flower.left + flower.right + flower.rotation}
          className={`absolute pointer-events-none ${className}`}
          style={{
            width: flower.size,
            height: flower.size,
            top: flower.top,
            left: flower.left,
            right: flower.right,
            fill: flower.colour,
            transform: `rotate(${flower.rotation}deg)`,
            opacity,
          }}
          viewBox="0 0 300 300"
          aria-hidden="true"
        >
          <circle cx="50" cy="20" r="20" />
          <circle cx="20" cy="40" r="20" />
          <circle cx="80" cy="40" r="20" />
          <circle cx="30" cy="75" r="20" />
          <circle cx="70" cy="75" r="20" />
          <circle cx="50" cy="50" r="15" fill={centerColour} />
        </svg>
      ))}
    </>
  );
};
