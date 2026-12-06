import { ArrowUpRight, Play } from 'lucide-react';
import { CaseStudy, FEATURED_CASES, VIDEO_LIBRARY, VideoItem } from '../data/portfolioData';
import { MediaImage } from './MediaImage';

interface FeaturedCasesSectionProps {
  onSelectCase: (caseStudy: CaseStudy) => void;
  onPlayVideo: (video: VideoItem) => void;
}

export function FeaturedCasesSection({
  onSelectCase,
  onPlayVideo,
}: FeaturedCasesSectionProps) {
  return (
    <section id="cases" className="scroll-mt-20 border-b border-[#232329] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
              SELECTED CAMPAIGNS · 核心代表案例
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              四个切面，直击品牌内容创意与爆款操盘力
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            以下均为独立主导落地的代表项目，涵盖跨界影像破圈、国民级明星 TVC、S 级新品抢跑与品牌 IP 建设。
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {FEATURED_CASES.map((item) => {
            const isWide = item.layout === 'wide';
            const linkedVideo = item.featuredVideoId
              ? VIDEO_LIBRARY.find((v) => v.id === item.featuredVideoId)
              : undefined;

            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] transition-colors duration-200 hover:border-[#3F3F46] ${
                  isWide ? 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-stretch' : 'lg:col-span-6'
                }`}
              >
                {/* Visual Container */}
                <div
                  className={`relative overflow-hidden bg-[#0C0C0F] ${
                    isWide
                      ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[380px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectCase(item)}
                    className="block h-full w-full text-left cursor-pointer"
                    aria-label={`查看案例详情：${item.title}`}
                  >
                    <MediaImage
                      src={item.cover}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                  </button>

                  {linkedVideo && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayVideo(linkedVideo);
                      }}
                      className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#09090B]/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md hover:border-[#FF2E54] hover:bg-[#FF2E54] transition-colors duration-150 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      播放关联成片
                    </button>
                  )}
                </div>

                {/* Editorial Narrative Container */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isWide ? 'lg:col-span-6' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#8E8E98] tabular-nums">
                        CASE {item.index}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#FF2E54] tabular-nums">
                        {item.impactFigure}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-medium text-[#A1A1AA]">
                      {item.categoryLine}
                    </p>

                    <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectCase(item)}
                        className="text-left hover:text-[#FF2E54] transition-colors duration-150 cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-[1.8] text-[#A1A1AA]">
                      {item.subtitle}
                    </p>

                    {/* Structured 3-Point Editorial Breakdown */}
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#232329] pt-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#232329]">
                      {item.highlights.map((hl, idx) => (
                        <div
                          key={hl.label}
                          className={idx === 0 ? 'sm:pr-4' : idx === 1 ? 'sm:px-4' : 'sm:pl-4'}
                        >
                          <p className="text-xs font-semibold text-[#E4E4E7]">{hl.label}</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98]">
                            {hl.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#232329] pt-5">
                    <p className="text-xs text-[#8E8E98]">{item.impactLabel}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={item.portfolioProofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/proof inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors duration-150 whitespace-nowrap"
                      >
                        {item.portfolioProofLabel}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectCase(item)}
                        className="group/open inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FF2E54] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                      >
                        展开案例全案
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
