import { Link } from "react-router-dom";
import { ContentCard } from "@/components/content-card";
import { PageGrid } from "@/components/item-grids";
import { useBatchViewCounts } from "@/hooks/useBatchViewCounts";
import { useSortToggle } from "@/hooks/useSortToggle";
import { BlogContent, chapterColorMap } from "@/pages/blog/BlogContent";
import { resolveBlogImageSrc } from "@/hooks/blogImages";
import { FlowerRow } from "@/components/flower-row";

const getPreviewImageUrl = (imageName: string) =>
  resolveBlogImageSrc(imageName, undefined);

type FeaturedArticle = {
  id: string;
  title: string;
  date: string;
  previewImage?: string;
  to: string;
  category: string;
  preview: string;
};

const featuredArticles: FeaturedArticle[] = [
  {
    id: "tips-for-moving",
    title: "Tips for Moving Abroad",
    date: "2026-01-04",
    previewImage: "movin.png",
    to: "/tips-for-moving",
    category: "Featured",
    preview: "Some lessons I learned from moving to Germany.",
  },
];

const getPreviewText = (content: string, maxLength = 200): string => {
  const text = content.replace(/\s+/g, " ").trim().replace(/^#+\s+.*/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`#]/g, "")
    .replace(/\n+/g, " ")
    .trim();

  return text.length <= maxLength ? text : `${text.slice(0, maxLength).trim()}...`;
};

const allPosts = [
  ...featuredArticles.map((a) => ({
    slug: a.id,
    statsSlug: a.id,
    to: a.to,
    title: a.title,
    date: a.date,
    previewImage: a.previewImage,
    chapter: a.category,
    // chapterColor: "#F6B838",
    chapterColor: "#82b0d4",
    chapterDescription: undefined,
    isFeatured: true,
    chapterOrder: -1,
    preview: a.preview,
    isExternal: false,
  })),
  ...Object.entries(BlogContent).flatMap(([header, posts]) =>
    posts.map((post, postIndex) => ({
      slug: post.slug,
      statsSlug: post.statsSlug,
      to: post.data.externalUrl || `/blog/${post.slug}`,
      title: post.data.title,
      date: post.data.date,
      previewImage: post.data.previewImage,
      chapter: post.formattedHeader,
      chapterColor: chapterColorMap[header],
      chapterDescription: post.chapterDescription,
      isFeatured: false,
      chapterOrder: post.seriesOrder * 100 + postIndex,
      preview: getPreviewText(post.content),
      isExternal: !!post.data.externalUrl,
    }))
  ),
];

const internalPostSlugsForViews = allPosts
  .filter((p) => !p.isExternal)
  .map((p) => p.statsSlug);

const Blog = () => {
  const { data: viewCounts = {}, isLoading: viewsLoading } =
    useBatchViewCounts(internalPostSlugsForViews);

  const { sortBy, SortToggle } = useSortToggle({
    options: [
      { id: "chapter", label: "chapter" },
      { id: "date", label: "date" },
    ],
    defaultOption: "date",
  });

  const sortedPosts = [...allPosts].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return a.chapterOrder - b.chapterOrder;
  });

  return (
    <PageGrid columns={1}>
      <div className="relative w-full overflow-hidden">
        <div className="relative z-10 w-full px-12 sm:px-16 md:px-20 lg:px-28 py-2 md:py-3 overflow-x-hidden">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-10">
            <h1 className="text-3xl md:text-5xl font-bold text-black tracking-tight">
              Blog
            </h1>
            <SortToggle />
          </div>

          <div className="flex flex-col gap-3">
            {sortedPosts.map((post) =>
              post.isExternal ? (
                <a key={post.slug} href={post.to} target="_blank" rel="noopener noreferrer">
                  <ContentCard
                    title={post.title}
                    subtitle={post.date}
                    image={post.previewImage ? getPreviewImageUrl(post.previewImage) : undefined}
                    category={post.chapter}
                    categoryColor={post.chapterColor}
                    categoryTooltip={post.chapterDescription}
                    isFeatured={post.isFeatured}
                    description={post.preview}
                  />
                </a>
              ) : (
                <Link key={post.slug} to={post.to}>
                  <ContentCard
                    title={post.title}
                    subtitle={post.date}
                    image={post.previewImage ? getPreviewImageUrl(post.previewImage) : undefined}
                    category={post.chapter}
                    categoryColor={post.chapterColor}
                    categoryTooltip={post.chapterDescription}
                    isFeatured={post.isFeatured}
                    description={post.preview}
                    viewStats={{
                      views: viewCounts[post.statsSlug] ?? 0,
                      loading: viewsLoading,
                    }}
                  />
                </Link>
              )
            )}
          </div>
        </div>

        <FlowerRow count={10} className="py-2 md:py-3" />
      </div>
    </PageGrid>
  );
};

export default Blog;
