import { defaultSchema } from "hast-util-sanitize";
import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
  type VideoHTMLAttributes,
} from "react";
import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";

import { Collapsible } from "@/components/collapsible";
import { resolveBlogImageSrc } from "@/hooks/blogImages";

const blogSanitizeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema?.tagNames ?? []), "video"],
  attributes: {
    ...defaultSchema.attributes,
    div: [...(defaultSchema.attributes?.div ?? []), "dataAlbum"],
    img: [...(defaultSchema?.attributes?.img ?? []), "title", "loading", "decoding"],
    video: ["src", "title", "controls", "loop", "muted", "playsinline", "preload", "poster"],
    source: [...(defaultSchema?.attributes?.source ?? []), "src", "type"],
  },
};

const imageTitleWidthSuffix = /\s*\|\s*w=(\d+)\s*$/;

function parseBlogImageTitle(title: string | undefined): {
  caption: string | undefined;
  maxWidthPx: number | undefined;
} {
  if (!title?.trim()) return { caption: undefined, maxWidthPx: undefined };
  const trimmed = title.trim();
  const match = trimmed.match(imageTitleWidthSuffix);
  if (!match) return { caption: trimmed, maxWidthPx: undefined };
  const maxWidthPx = Number(match[1]);
  const caption = trimmed.slice(0, match.index).trim();
  return { caption: caption || undefined, maxWidthPx };
}

interface BlogPostMarkdownProps {
  markdown: string;
  postSlug?: string;
}

const ExpandIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

const BlogVideo = ({
  src,
  poster,
  title,
  children,
  postSlug,
  ...props
}: VideoHTMLAttributes<HTMLVideoElement> & { title?: string; postSlug?: string }) => {
  const resolved = src ? resolveBlogImageSrc(src, postSlug) : undefined;
  const { caption, maxWidthPx } = parseBlogImageTitle(title);
  // min(...) keeps the declared max-width on desktop without forcing overflow on narrow mobile screens.
  const videoStyle = maxWidthPx ? { maxWidth: `min(${maxWidthPx}px, 100%)` } : undefined;
  const posterSrc = poster ? resolveBlogImageSrc(poster, postSlug) : undefined;
  const videoRef = useRef<HTMLVideoElement>(null);
  const driveId = resolved?.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)\/(?:view|preview)(?:[?#].*)?$/)?.[1];

  if (driveId) {
    return (
      <figure className="mx-auto my-4 md:my-6" style={videoStyle}>
        <a
          href={resolved}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${caption || "video"} in Google Drive (new tab)`}
          className="drive-video-preview group relative aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-slate-800 p-3 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {posterSrc && <img src={posterSrc} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
          <span className="relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-black/80 px-4 py-2 text-center text-sm font-semibold text-white group-hover:bg-black">
            <span aria-hidden="true">▶</span> Open in Google Drive
          </span>
        </a>
        <div className="drive-player aspect-video w-full overflow-hidden rounded-lg bg-black">
          <iframe
            src={`https://drive.google.com/file/d/${driveId}/preview`}
            title={caption || "Google Drive video"}
            className="block h-full w-full"
            loading="lazy"
            allowFullScreen
          />
        </div>
        <figcaption className="drive-player-caption mt-2 text-center text-sm">
          <a href={resolved} target="_blank" rel="noopener noreferrer" className="text-(--link) underline">
            Watch {caption || "video"} on Google Drive
          </a>
        </figcaption>
      </figure>
    );
  }

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (typeof (video as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen === "function") {
      (video as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
    }
  };

  return (
    <figure className="my-4 md:my-6">
      <div className="relative mx-auto" style={videoStyle}>
        <video
          {...props}
          ref={videoRef}
          src={resolved}
          poster={posterSrc}
          controls
          playsInline
          preload="metadata"
          className="max-w-full h-auto rounded-lg border border-gray-200 block"
        >
          {children}
        </video>
        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="View fullscreen"
          className="absolute top-2 right-2 rounded-md bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
        >
          <ExpandIcon />
        </button>
      </div>
      {caption ? (
        <figcaption className="mt-2 text-center text-sm text-gray-600">{caption}</figcaption>
      ) : null}
    </figure>
  );
};

type PhotoGroup = {
  photos: { src: string; alt: string }[];
  index: number;
};

const PhotoViewer = ({ group, onClose }: { group: PhotoGroup; onClose: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(group.index);
  const count = group.photos.length;
  const move = (step: number) => setIndex(i => (i + step + count) % count);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-black/90 text-white backdrop:bg-transparent open:flex touch-pinch-zoom items-center justify-center p-4"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) && (window.visualViewport?.scale ?? 1) <= 1) {
          move(dx < 0 ? 1 : -1);
        }
      }}
    >
      <button type="button" onClick={onClose} aria-label="Close"
        className="absolute top-4 right-4 rounded-md bg-black/60 p-3 hover:bg-black/80">
        <CloseIcon />
      </button>
      <img {...group.photos[index]} className="max-h-full max-w-full object-contain" />
      {count > 1 && (
        <div className="absolute bottom-4 flex items-center gap-2 rounded-full bg-black/70 px-1 text-sm">
          <button type="button" aria-label="Previous photo" className="size-11 text-xl" onClick={() => move(-1)}>←</button>
          <span aria-live="polite" className="tabular-nums">{index + 1} / {count}</span>
          <button type="button" aria-label="Next photo" className="size-11 text-xl" onClick={() => move(1)}>→</button>
        </div>
      )}
    </dialog>
  );
};

const BlogImage = ({
  src,
  alt,
  title,
  postSlug,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { title?: string; postSlug?: string }) => {
  const thumbnail = useRef<HTMLImageElement>(null);
  const [group, setGroup] = useState<PhotoGroup | null>(null);
  const openViewer = () => {
    const image = thumbnail.current;
    if (!image) return;
    const row = image.closest(".blog-photo-row");
    const images = row ? Array.from(row.querySelectorAll<HTMLImageElement>(".blog-photo > img")) : [image];
    setGroup({
      photos: images.map(({ src, alt }) => ({ src, alt })),
      index: images.indexOf(image),
    });
  };
  const resolved = src ? resolveBlogImageSrc(src, postSlug) : undefined;
  const alignLeft = /\s*\|\s*align=left\s*$/.test(title ?? "");
  const imageTitle = alignLeft ? title?.replace(/\s*\|\s*align=left\s*$/, "") : title;
  const { caption, maxWidthPx } = parseBlogImageTitle(imageTitle);
  // min(...) keeps the declared max-width on desktop without forcing overflow on narrow mobile screens.
  const wrapperStyle = maxWidthPx ? { maxWidth: `min(${maxWidthPx}px, 100%)` } : undefined;

  const imageButton = (
    <div
      className={"blog-photo relative block " + (alignLeft ? "mr-auto" : "mx-auto") + (caption ? "" : " my-4 md:my-6")}
      style={wrapperStyle}
    >
      <img
        {...props}
        src={resolved}
        ref={thumbnail}
        alt={alt ?? ""}
        className="block h-auto w-full cursor-zoom-in rounded-lg border border-gray-200"
        loading="lazy"
        decoding="async"
        onClick={openViewer}
      />
      <button
        type="button"
        onClick={openViewer}
        aria-label="View fullscreen"
        className="absolute top-2 right-2 rounded-md bg-black/60 p-1.5 text-white opacity-80 transition-opacity hover:bg-black/80 hover:opacity-100"
      >
        <ExpandIcon />
      </button>
    </div>
  );

  const content = caption ? (
    <figure className="my-4 md:my-6">
      {imageButton}
      <figcaption className="mt-2 text-center text-sm text-gray-600">{caption}</figcaption>
    </figure>
  ) : (
    imageButton
  );

  return (
    <>
      {content}
      {group && <PhotoViewer group={group} onClose={() => setGroup(null)} />}
    </>
  );
};

const reactNodeToText = (node: ReactNode): string => {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(reactNodeToText).join("");
  if (isValidElement(node)) return reactNodeToText(node.props.children);
  return "";
};

const applyCollapseMarkers = (markdown: string): string => {
  const lines = markdown.split("\n");
  const out: string[] = [];
  let inCollapse = false;

  const startMarker = "[!collapse-start]";
  const endMarker = "[!collapse-end]";

  for (const line of lines) {
    const trimmed = line.trim();
    const lower = trimmed.toLowerCase();

    if (!inCollapse && lower.startsWith(startMarker)) {
      const title = trimmed.slice(startMarker.length).trim();
      out.push(`> ${startMarker} ${title}`.trimEnd());
      inCollapse = true;
      continue;
    }

    if (inCollapse && lower === endMarker) {
      inCollapse = false;
      out.push("");
      continue;
    }

    out.push(inCollapse ? `> ${line}` : line);
  }

  return out.join("\n");
};

export const BlogPostMarkdown = ({ markdown, postSlug }: BlogPostMarkdownProps) => {
  return (
    <div className="overflow-hidden wrap-break-word">
    <Markdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, blogSanitizeSchema], rehypeKatex]}
      components={{
        a: ({ children, href, ...props }) => (
          <a
            href={href}
            className="text-(--link) hover:text-(--sky-reflection) underline wrap-break-word"
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            {...props}
          >
            {children}
          </a>
        ),
        p: ({ children, node, ...props }) => {
          if (
            children &&
            Array.isArray(children) &&
            children.length === 1 &&
            children[0] === "<br>"
          ) {
            return <div className="my-4 md:my-6"></div>;
          }
          const hasImage = node?.children?.some(
            (c: { type?: string; tagName?: string }) =>
              c.type === "element" && (c.tagName === "img" || c.tagName === "video"),
          );
          if (hasImage) {
            const items = node?.children?.filter(c => c.type !== "text" || c.value.trim()) ?? [];
            const first = items[0] ?? undefined;
            const firstTitle = first?.type === "element" ? first.properties.title : undefined;
            const alignLeft = firstTitle === "|row|align=left";
            const useRow = items.length > 1 || firstTitle === "|row" || alignLeft;
            if (useRow && items.every(c => c.type === "element" && c.tagName === "img")) {
              return (
                <div {...props} data-align={alignLeft ? "left" : undefined} className="blog-photo-row my-3 flex gap-2 overflow-x-auto pb-1 md:gap-3">
                  {children}
                </div>
              );
            }
            return <div className="my-3 md:my-4" {...props}>{children}</div>;
          }
          return (
            <p className="my-3 md:my-4" {...props}>
              {children}
            </p>
          );
        },
        h1: ({ children, ...props }) => (
          <h1 {...props} className="text-4xl md:text-5xl font-bold mt-6 md:mt-8 mb-3 md:mb-4">
            {children}
          </h1>
        ),
        h2: ({ children, ...props }) => (
          <h2 {...props} className="text-2xl md:text-3xl font-bold mt-5 md:mt-6 mb-2 md:mb-3">
            {children}
          </h2>
        ),
        h3: ({ children, ...props }) => (
          <h3 {...props} className="text-lg md:text-xl font-semibold mt-4 md:mt-5 mb-2">
            {children}
          </h3>
        ),
        h4: ({ children, ...props }) => (
          <h4 {...props} className="text-base md:text-lg font-semibold mt-3 md:mt-4 mb-1 md:mb-2">
            {children}
          </h4>
        ),
        h5: ({ children, ...props }) => (
          <h5 {...props} className="text-sm md:text-base font-semibold mt-2 md:mt-3 mb-1">
            {children}
          </h5>
        ),
        h6: ({ children, ...props }) => (
          <h6 {...props} className="text-xs md:text-sm font-semibold mt-2 md:mt-3 mb-1">
            {children}
          </h6>
        ),
        ul: ({ children, ...props }) => {
          if (
            children &&
            Array.isArray(children) &&
            children.length === 1 &&
            (children[0] === "*" || children[0] === "-")
          ) {
            return <div className="my-4 md:my-6"></div>;
          }
          return (
            <ul className="list-disc pl-4 md:pl-5 my-3 md:my-4 space-y-1 md:space-y-2" {...props}>
              {children}
            </ul>
          );
        },
        ol: ({ children, ...props }) => (
          <ol className="list-decimal pl-4 md:pl-5 my-3 md:my-4 space-y-1 md:space-y-2" {...props}>
            {children}
          </ol>
        ),
        li: ({ children, ...props }) => (
          <li className="ml-1 md:ml-2 pl-1" {...props}>
            {children}
          </li>
        ),
        img: ({ src, alt, title, ...props }) => (
          <BlogImage src={src} alt={alt} title={title === "|row" || title === "|row|align=left" ? undefined : title} postSlug={postSlug} {...props} />
        ),
        video: ({ src, title, children, ...props }) => (
          <BlogVideo src={src} title={title} postSlug={postSlug} {...props}>
            {children}
          </BlogVideo>
        ),
        table: ({ children, ...props }) => (
          <div className="my-4 md:my-6 overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm" {...props}>
              {children}
            </table>
          </div>
        ),
        thead: ({ children, ...props }) => (
          <thead className="bg-gray-100 text-gray-900" {...props}>
            {children}
          </thead>
        ),
        tbody: ({ children, ...props }) => <tbody {...props}>{children}</tbody>,
        tr: ({ children, ...props }) => <tr className="border-b border-gray-200 last:border-0" {...props}>{children}</tr>,
        th: ({ children, ...props }) => (
          <th className="border border-gray-200 px-3 py-2 font-semibold align-top" {...props}>
            {children}
          </th>
        ),
        td: ({ children, ...props }) => (
          <td className="border border-gray-200 px-3 py-2 align-top text-gray-800" {...props}>
            {children}
          </td>
        ),
        pre: ({ children, ...props }) => (
          <pre
            className="my-4 md:my-6 overflow-x-auto rounded-lg border border-sky-200/80 bg-sky-50 px-4 py-3 text-sm text-slate-800"
            {...props}
          >
            {children}
          </pre>
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = Boolean(className?.startsWith("language-"));
          if (isBlock) {
            return (
              <code
                className={`${className} bg-transparent font-mono text-[0.875em] leading-relaxed text-slate-800`}
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <code
              className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800"
              {...props}
            >
              {children}
            </code>
          );
        },
        blockquote: ({ children, ...props }) => {
          const marker = "[!collapse-start]";
          const rendered = Children.toArray(children);
          const meaningful = rendered.filter((child) => reactNodeToText(child).trim().length > 0);

          if (meaningful.length === 0) {
            return (
              <blockquote className="border-l-4 border-gray-300 pl-4 my-4 text-gray-700" {...props}>
                {children}
              </blockquote>
            );
          }

          const firstText = reactNodeToText(meaningful[0]).trim();
          const isCollapsible = firstText.toLowerCase().startsWith(marker);

          if (!isCollapsible) {
            return (
              <blockquote className="border-l-4 border-gray-300 pl-4 my-4 text-gray-700" {...props}>
                {children}
              </blockquote>
            );
          }

          const summaryText = firstText.slice(marker.length).trim();
          const summary = summaryText || "Details";
          const content = meaningful.slice(1);

          return (
            <Collapsible summary={summary} variant="markdown">
              {content}
            </Collapsible>
          );
        },
      }}
    >
      {applyCollapseMarkers(markdown)}
    </Markdown>
    </div>
  );
};
