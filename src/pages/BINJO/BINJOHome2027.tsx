import type React from "react";
import { Link } from "react-router-dom";
import { FlowerRow } from "@/components/flower-row";
import { PlainBox } from "@/components/item-box";
import { PageGrid } from "@/components/item-grids";
import { BINJO2027 } from "@/pages/BINJO/BINJO2027";
import { SparkleText } from "@/components/sparkle-text";

const BINJOHome2027: React.FC = () => {
  return (
    <div>
      <PageGrid columns={1} style={{ alignItems: "left" }}>
        <div className="relative flex flex-col w-full min-h-screen py-8 overflow-hidden">
          <div className="relative z-10 flex flex-col w-full flex-1">
            <FlowerRow count={20} colours={["#82b0d4", "#2C0F57", "#f6b838", "#fedcf4"]}/>
            <div className="flex flex-col md:flex-row justify-center items-center w-full flex-1">
              <PlainBox 
                className="w-[90%] md:w-[30%] mx-4 md:mx-24 mt-8 md:mt-0"
              >
                <h1 className="mb-4 md:mt-8 text-xl md:text-2xl font-bold text-center">
                  <SparkleText>Welcome to my new years resolution BINJO</SparkleText>
                </h1>
                <p className="text-center text-sm md:text-base p-2 md:p-0">
                  <SparkleText>This card shows my bucket list items for 2027. The goal
                  is to complete as many of them as I can, and every time I get a
                  binjo (a full row / column / diagonal), I do something fun :)</SparkleText>
                </p>
                <div className="text-center mt-4">
                  <Link 
                    to="/binjo-archive" 
                    className="text-(--link) hover:text-(--sky-reflection) underline"
                  >
                    <SparkleText>View the BINJO Archive →</SparkleText>
                  </Link>
                </div>
              </PlainBox>
              <BINJO2027 />
            </div>
            <FlowerRow count={20} colours={["#82b0d4", "#2C0F57", "#f6b838", "#fedcf4"]}/>
          </div>
        </div>
      </PageGrid>
    </div>
  );
};

export default BINJOHome2027;
