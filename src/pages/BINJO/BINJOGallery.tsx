import { useState } from "react";
import { PictureCard } from "@/components/picture-card";
import { TabScroll } from "@/components/tab-scroll";
import { humanizeId, stripExtension } from "@/hooks/media";

const allPictureFiles = import.meta.glob("@/content/binjo/gallery_data/**/*.{jpg,jpeg,png,gif,webp}", {
  eager: true,
  import: "default"
}) as Record<string, string>;

const GALLERY_MARKER = "/gallery_data/";

interface GalleryStructure {
  [folderName: string]: { id: string; src: string; alt: string }[];
}

interface BINJOGalleryProps {
  year?: number;
  title?: string;
  subtitle?: string;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}

export const BINJOGallery = ({ 
  year = 2027,
  title = "BINJO Gallery",
  subtitle = "Photos documenting various binjo items.",
  gradientFrom = "from-(--sky-reflection)",
  gradientVia = "via-(--petal-frost)",
  gradientTo = "to-(--light-gold)"
}: BINJOGalleryProps) => {
  const yearPrefix = `${GALLERY_MARKER}${year}/`;
  
  const pictureFiles = Object.entries(allPictureFiles).filter(([path]) => 
    path.includes(yearPrefix)
  );

  const galleryByFolder = pictureFiles.reduce(
    (acc: GalleryStructure, [path, url]) => {
      const relativePath = path.split(GALLERY_MARKER)[1] ?? "";
      const folderName = relativePath.split("/")[1] ?? "";
      const filename = stripExtension(path.split('/').pop() ?? "");
      
      if (!acc[folderName]) {
        acc[folderName] = [];
      }
      
      acc[folderName].push({
        id: `${folderName}-${acc[folderName].length + 1}`,
        src: url,
        alt: humanizeId(filename),
      });
      
      return acc;
    },
    {}
  );

  const [hoveredCategory, setHoveredCategory] = useState<string>(Object.keys(galleryByFolder)[0] || "");

  const pictureGalleryTabs = Object.entries(galleryByFolder).map(([folderName, pictures]) => ({
    id: folderName,
    label: humanizeId(folderName),
    content: (position: string) => (
      <>
        {pictures.map((picture) => (
          <div
            key={`${picture.id}-${position}`}
            className="shrink-0 w-[280px] md:w-[350px] h-[280px] md:h-[350px]"
          >
            <PictureCard 
              src={picture.src} 
              alt={picture.alt}
              hoverLabel={picture.alt}
              tag={humanizeId(folderName)}
              isHighlighted={hoveredCategory === folderName}
            />
          </div>
        ))}
      </>
    )
  }));

  if (pictureGalleryTabs.length === 0) {
    return null;
  }

  return (
      <TabScroll 
        tabs={pictureGalleryTabs} 
        title={<GalleryTitle title={title} subtitle={subtitle} year={year} />}
        onTabHover={setHoveredCategory}
        gradientFrom={gradientFrom}
        gradientVia={gradientVia}
        gradientTo={gradientTo}
      />
  );
};

const GalleryTitle = ({ title, subtitle, year }: { title: string, subtitle: string, year: number }) => {
  return (
    <>
      <h1 className="text-xl md:text-2xl font-bold my-2 md:my-4 text-center">{title} {year}</h1>
      <p className="text-xs md:text-sm text-center mb-6">{subtitle}</p>
    </>
  );
};