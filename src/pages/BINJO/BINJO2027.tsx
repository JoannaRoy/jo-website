import { BinjoBoard, parseBinjoCsv } from "@/components/binjo";
import rawCsv from "@/content/binjo/2027_binjo_progress.csv?raw";

const data = parseBinjoCsv(rawCsv);

const customColours = {
  completed: "#05a870",
  planned: "#f6b838",
  remaining: "#82b0d4",
  cellEven: "#fedcf4",
  cellOdd: "#82b0d4",
  centerCell: "bg-(--light-gold)",
};

const customFonts = {
  title: "'Patrick Hand', cursive",
  cell: "'Poppins', sans-serif",
};

const CustomStar = () => (
  <svg viewBox="0 0 24 24" fill="#f6b838" style={{ width: "85%", height: "85%" }} aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export function BINJO2027() {
  return (
    <div className="flex flex-col items-center justify-center p-4 binjo-smaller-text bg-(--white) rounded-2xl">
      <BinjoBoard
        data={data}
        title="BINJO"
        colors={customColours}
        fonts={customFonts}
        starIcon={<CustomStar />}
      />
    </div>
  );
}
