import { Navigate, useNavigate, useParams } from "react-router-dom";
import { CategoryTag, faintCategoryColor } from "@/components/content-card";
import { BlogPostMarkdown } from "@/components/blog-post-markdown";
import { ArrowLeft } from "@/components/icons/arrow-left";
import { PageGrid } from "@/components/item-grids";
import { ScatteredFlowers } from "@/components/scattered-flowers";
import { ReactionBar } from "@/components/reaction-bar";
import { ViewCount } from "@/components/view-count";
import { useViewCount } from "@/hooks/useViewCount";
import { BlogContent, blogFolderByLegacy, chapterColorMap } from "@/pages/blog/BlogContent";

const BlogPost = () => {
  const { header, title } = useParams();
  const navigate = useNavigate();
  const canonicalHeader = header ? (blogFolderByLegacy[header] ?? header) : header;
  const legacyFolder = header ? blogFolderByLegacy[header] : undefined;
  const slug = `${canonicalHeader}/${title}`;
  const post = canonicalHeader
    ? BlogContent[canonicalHeader]?.find((post) => post.slug === slug)
    : undefined;
  const statsSlug = post?.statsSlug ?? slug;
  const { views, loading: viewsLoading } = useViewCount(statsSlug, !legacyFolder);
  const chapterColor = canonicalHeader ? chapterColorMap[canonicalHeader] : undefined;

  if (legacyFolder && title) {
    return <Navigate to={`/blog/${legacyFolder}/${title}`} replace />;
  }

  const handleBackClick = () => {
    navigate("/blog");
  };

  return (
    <PageGrid columns={1}>
      <div className="relative w-full max-w-full min-w-0 overflow-hidden">
        <ScatteredFlowers
          count={28}
          colours={["#82b0d4", "#2C0F57", "#f6b838", "#fedcf4", "#c34832", "#05a870"]}
          centerColour="#fffdee"
          edgeMax={7}
          topRange={{ min: 1, max: 99 }}
          sizeRange={{ min: 24, max: 40 }}
          opacity={0.8}
        />
        <div className="relative z-10 w-full max-w-full min-w-0 overflow-x-hidden px-12 sm:px-16 md:px-20 lg:px-28 py-6 md:py-8">
          <button
            onClick={handleBackClick}
            className="mb-6 flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-all hover:translate-x-[-4px] duration-200 group"
            type="button"
          >
            <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" title="Back to Blog Home" />
            <span className="text-base md:text-lg font-semibold">Back to Blog</span>
          </button>
          <div
            className="rounded-lg border-2 border-black px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-8"
            style={{ backgroundColor: faintCategoryColor(chapterColor) }}
          >
            <div className="mb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-3">
              {post?.formattedHeader && (
                <CategoryTag
                  label={post.formattedHeader}
                  color={chapterColor}
                  tooltip={post.chapterDescription}
                />
              )}
              <ReactionBar slug={statsSlug} />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full mb-8 md:mb-10 gap-3 py-4">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 m-0 min-w-0 break-words">
                {post?.data.title}
              </h1>
              <ViewCount views={views} loading={viewsLoading} className="sm:ml-4 shrink-0" />
            </div>
            
            <div className="w-full mb-8 md:mb-10 pb-6 border-b border-gray-200">
              <p className="text-sm md:text-base text-gray-600 font-medium">
                {post?.data.date}
              </p>
            </div>
            <BlogPostMarkdown markdown={post?.content ?? ""} postSlug={slug} />
          </div>
        </div>
      </div>
    </PageGrid>
  );
};

export default BlogPost;
