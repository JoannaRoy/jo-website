import type React from "react";
import { FlowerRow } from "@/components/flower-row";
import { PlainBox } from "@/components/item-box";
import { PageGrid } from "@/components/item-grids";
import { ScatteredFlowers } from "@/components/scattered-flowers";
import { BINJO2026, WOW2026 } from "@/pages/BINJO/binjo_archive/2026/BINJO2026";

const BINJOHome2026: React.FC = () => {
  return (
    <div>
      <PageGrid columns={1} style={{ alignItems: "left" }}>
        <div className="flex flex-col w-full min-h-screen py-8">
          <FlowerRow count={20} colours={["#f87171", "#93c5fd", "#f9a8d4"]} centerColour="#fef3c7" />
          <div className="flex flex-col md:flex-row justify-center items-center w-full flex-1">
            <PlainBox 
              className="w-[90%] md:w-[30%] mx-4 md:mx-24 mt-8 md:mt-0"
            >
              <h1 className="mb-4 md:mt-8 text-xl md:text-2xl font-bold text-center">
                BINJO Archive: 2026
              </h1>
              <p className="text-center text-sm md:text-base p-2 md:p-0">
                This card shows all of my bucket list items for 2026. The goal
                is to complete as many of them as I can, and every time I get a
                binjo (a full row / column / diagonal filled up), I get to do something fun :)
              </p>
              <p className="text-center text-sm md:text-base p-2 md:p-0">
                If you want to make your own binjo card, you can use the <a href="https://www.npmjs.com/package/react-binjo">react-binjo</a> component.
              </p>
            </PlainBox>
            <BINJO2026 />
          </div>
          <FlowerRow count={20} colours={["#f87171", "#93c5fd", "#f9a8d4"]} centerColour="#fef3c7" />
        </div>
        <div className="flex justify-center w-full min-h-screen mt-12 md:mt-24">
        <div className="flex flex-col items-center justify-center bg-cream p-4 md:p-10 w-full relative overflow-hidden max-w-full">
          <ScatteredFlowers colours={["#f87171", "#93c5fd", "#f9a8d4"]} centerColour="#fef3c7" />
          <div className="max-w-full overflow-hidden px-2 md:px-0">
            <WOW2026 />
          </div>
        </div>
        </div>
      </PageGrid>
    </div>
  );
};

export default BINJOHome2026;
