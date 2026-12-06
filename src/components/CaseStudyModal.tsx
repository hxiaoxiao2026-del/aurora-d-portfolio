import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Play, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CaseStudy, VIDEO_LIBRARY, VideoItem } from '../data/portfolioData';
import { MediaImage } from './MediaImage';
import { ImageLightboxState } from './MediaLightbox';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  allCases: CaseStudy[];
  onSelectCase: (caseStudy: CaseStudy) => void;
  onClose: () => void;
  onPlayVideo: (video: VideoItem) => void;
  onOpenGalleryLightbox: (state: ImageLightboxState) => void;
}

export function CaseStudyModal({
  caseStudy,
  allCases,
  onSelectCase,
  onClose,
  onPlayVideo,
  onOpenGalleryLightbox,
}: CaseStudyModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!caseStudy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [caseStudy, onClose]);

  useEffect(() => {
    if (caseStudy && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [caseStudy?.id]);

  if (!caseStudy) return null;

  const currentIdx = allCases.findIndex((c) => c.id === caseStudy.id);
  const prevCase =
    currentIdx >= 0 ? allCases[(currentIdx - 1 + allCases.length) % allCases.length] : null;
  const nextCase =
    currentIdx >= 0 ? allCases[(currentIdx + 1) % allCases.length] : null;

  const relatedVideoIds = [
    ...(caseStudy.featuredVideoId ? [caseStudy.featuredVideoId] : []),
    ...(caseStudy.extraVideoIds ?? []),
  ];
  const relatedVideos = relatedVideoIds
    .map((id) => VIDEO_LIBRARY.find((v) => v.id === id))
    .filter((v): v is VideoItem => Boolean(v));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        ref={scrollContainerRef}
        className="animate-panel-settle relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#0D0D10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#232329] bg-[#0D0D10]/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#FF2E54] tabular-nums">
              CASE {caseStudy.index} · {caseStudy.impactFigure}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">
              {caseStudy.categoryLine}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={caseStudy.portfolioProofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#27272A] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] hover:border-[#FF2E54] hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              {caseStudy.portfolioProofLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {caseStudy.secondaryProofUrl && caseStudy.secondaryProofLabel && (
              <a
                href={caseStudy.secondaryProofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1 rounded-lg border border-[#27272A] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-[#52525B] hover:text-white transition-colors duration-150 whitespace-nowrap"
              >
                {caseStudy.secondaryProofLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#27272A] text-[#D4D4D8] hover:border-[#52525B] hover:text-white transition-colors cursor-pointer"
              aria-label="关闭案例详情"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div key={caseStudy.id} className="animate-panel-settle p-6 sm:p-8 lg:p-10">
          <h2
            id="case-modal-title"
            className="font-serif text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl"
          >
            {caseStudy.title}
          </h2>
          <p className="mt-3 text-sm leading-[1.85] text-[#A1A1AA] sm:text-base">
            {caseStudy.subtitle}
          </p>

          {/* 3-Column Strategy Breakdown */}
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#232329] bg-[#232329] md:grid-cols-3">
            <div className="bg-[#111114] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF2E54]">
                01 · 情绪与趋势洞察
              </p>
              <p className="mt-2.5 text-sm leading-[1.8] text-[#D4D4D8]">
                {caseStudy.insight}
              </p>
            </div>
            <div className="bg-[#111114] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF2E54]">
                02 · 创意与审美把控
              </p>
              <p className="mt-2.5 text-sm leading-[1.8] text-[#D4D4D8]">
                {caseStudy.craft}
              </p>
            </div>
            <div className="bg-[#111114] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF2E54]">
                03 · 0–100 落地与结果
              </p>
              <p className="mt-2.5 text-sm leading-[1.8] text-[#D4D4D8]">
                {caseStudy.execution}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#232329] pb-6 text-xs text-[#A1A1AA]">
            <span className="font-mono uppercase tracking-[0.14em] text-[#8E8E98]">
              核心交付
            </span>
            {caseStudy.deliverables.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4 text-[#E4E4E7]">
                {idx > 0 && <span className="text-[#3F3F46]">·</span>}
                {item}
              </span>
            ))}
          </div>

          {/* Related Video Strip */}
          {relatedVideos.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-white">关联影视成片</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedVideos.map((video) => (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => onPlayVideo(video)}
                    className="group flex items-center gap-4 rounded-xl border border-[#232329] bg-[#111114] p-3 text-left hover:border-[#FF2E54]/60 hover:bg-[#151519] transition-colors duration-150 cursor-pointer"
                  >
                    <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-[#09090B]">
                      <MediaImage
                        src={video.cover}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF2E54] text-white transition-transform duration-200 group-hover:scale-110">
                          <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                        </span>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {video.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#A1A1AA]">
                        {video.summary}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Authentic Project Visual Gallery — Opens Full Swipeable Lightbox */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-white">
              项目物料与实拍留档
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {caseStudy.gallery.map((media, idx) => (
                <figure
                  key={media.src}
                  className="group overflow-hidden rounded-xl border border-[#232329] bg-[#111114] hover:border-[#3F3F46] transition-colors duration-150"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenGalleryLightbox({
                        items: caseStudy.gallery.map((g) => ({
                          src: g.src,
                          caption: g.caption,
                          meta: g.note,
                        })),
                        index: idx,
                      })
                    }
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] cursor-zoom-in"
                  >
                    <MediaImage
                      src={media.preview || media.src}
                      alt={media.caption}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>
                  <figcaption className="flex items-baseline justify-between gap-2 px-4 py-3">
                    <span className="text-xs font-medium text-[#E4E4E7]">{media.caption}</span>
                    {media.note && (
                      <span className="font-mono text-[11px] text-[#FF2E54] shrink-0">
                        {media.note}
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next Case Continuous Reading Footer */}
        {prevCase && nextCase && allCases.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#232329] bg-[#0A0A0D] px-6 py-4 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectCase(prevCase)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#232329] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#D4D4D8] hover:border-[#52525B] hover:text-white transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A1A1AA]" />
              <span className="max-w-[180px] truncate">
                {prevCase.index} · {prevCase.title}
              </span>
            </button>

            <span className="font-mono text-xs text-[#8E8E98] tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')} / {String(allCases.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onSelectCase(nextCase)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#16161B] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF2E54] hover:bg-[#FF2E54] transition-colors duration-150 cursor-pointer"
            >
              <span className="max-w-[180px] truncate">
                {nextCase.index} · {nextCase.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
