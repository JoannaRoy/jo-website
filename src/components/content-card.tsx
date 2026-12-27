import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ViewCount } from "@/components/view-count";

export type ContentCardLink = {
  label: string;
  url: string;
};

type ContentCardProps = {
  title: string;
  subtitle: string;
  image?: string;
  description?: string;
  expandableContent?: string;
  links?: ContentCardLink[];
  tags?: string[];
  category?: string;
  categoryColor?: string;
  categoryTooltip?: string;
  isFeatured?: boolean;
  viewStats?: { views: number; loading: boolean };
};

export const lightenCategoryColor = (color?: string) => {
  if (!color) return "var(--light-gold)";
  return `color-mix(in srgb, ${color} 80%, var(--white))`;
};

export const faintCategoryColor = (color?: string) => {
  if (!color) return "var(--white)";
  return `color-mix(in srgb, ${color} 20%, var(--white))`;
};

export const CategoryTag = ({
  label,
  color,
  tooltip,
  isFeatured,
  className = "",
}: {
  label: string;
  color?: string;
  tooltip?: string;
  isFeatured?: boolean;
  className?: string;
}) => (
  <span
    className={`group/tag relative inline-flex items-center gap-1 w-fit text-xs px-2 py-0.5 rounded border-2 border-black/30 ${tooltip ? "cursor-help" : ""} ${className}`}
    style={{  
      color: "black",
      backgroundColor: `color-mix(in srgb, ${color} 20%, var(--white))`,
    }}
  >
    {isFeatured && <span>★</span>}
    {label}
    {tooltip && (
      <span
        role="tooltip"
        className="pointer-events-none absolute left-0 top-full z-30 mt-1.5 hidden w-72 max-w-[min(18rem,calc(100vw-2rem))] rounded-md bg-gray-900 px-2.5 py-2 text-left text-xs font-normal leading-relaxed text-white shadow-lg group-hover/tag:block"
      >
        {tooltip}
      </span>
    )}
  </span>
);

export const ContentCard = ({
  title,
  subtitle,
  image,
  description,
  expandableContent,
  links,
  tags,
  category,
  categoryColor,
  categoryTooltip,
  isFeatured,
  viewStats,
}: ContentCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isExpandable = !!expandableContent;

  const handleToggle = () => setIsExpanded((prev) => !prev);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <article
      className={`group p-4 md:p-5 rounded-lg border-2 border-black hover:border-black/60 ${isExpandable ? "cursor-pointer" : ""} transition-colors`}
      style={{ backgroundColor: lightenCategoryColor(categoryColor) }}
      onClick={isExpandable ? handleToggle : undefined}
      onKeyDown={isExpandable ? handleKeyDown : undefined}
      tabIndex={isExpandable ? 0 : undefined}
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-40 sm:w-64 sm:h-32 md:w-80 md:h-40 object-cover shrink-0 sm:self-center border border-black"
          />
        )}

        <div className="flex flex-col grow min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-3 mb-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-wrap min-w-0">
              <h3 className="text-sm md:text-lg font-semibold text-black break-words">
                {title}
              </h3>
            </div>
            {(subtitle || viewStats) && (
              <div className="flex flex-col items-end gap-0.5 shrink-0 text-xs text-black/60">
                {subtitle && <span>{subtitle}</span>}
                {viewStats && (
                  <ViewCount
                    views={viewStats.views}
                    loading={viewStats.loading}
                  />
                )}
              </div>
            )}
          </div>

          {category && (
            <CategoryTag
              label={category}
              color={categoryColor}
              tooltip={categoryTooltip}
              isFeatured={isFeatured}
              className="mb-2"
            />
          )}

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-black/70 bg-(--white)/70 border-2 border-black/30 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {description && (
            <div className="pt-4 mt-2 border-t-2 border-black/20 overflow-hidden">
              <div className="text-xs sm:text-sm text-black/80 leading-relaxed prose prose-sm max-w-none break-words prose-a:text-[var(--link)] hover:prose-a:text-[var(--sky-reflection)] prose-a:no-underline hover:prose-a:underline">
                <ReactMarkdown>{description}</ReactMarkdown>
              </div>
            </div>
          )}

          <AnimatePresence>
            {isExpanded && expandableContent && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t-2 border-black/20">
                  <div className="text-sm text-black/80 leading-relaxed prose prose-sm max-w-none prose-a:text-[var(--link)] hover:prose-a:text-[var(--sky-reflection)] prose-a:no-underline hover:prose-a:underline">
                    <ReactMarkdown>{expandableContent}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isExpandable && (
            <span className="text-xs text-black/60 mt-3 group-hover:text-black transition-colors">
              {isExpanded ? "↑ show less" : "↓ read more"}
            </span>
          )}

          {links && links.length > 0 && (
            <div className="pt-3 mt-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-black/70">links:</span>
                {links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-medium px-2 py-1 rounded border-2 border-black/30 bg-(--white)/70 text-black hover:bg-(--white) transition-colors"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
