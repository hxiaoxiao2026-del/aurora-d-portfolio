import { ArrowUpRight, Expand, Play } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_LINKS,
  POSTER_SHOWCASE,
  VIDEO_LIBRARY,
  VideoItem,
  WEBSITE_SHOWCASE,
} from '../data/portfolioData';
import { MediaImage } from './MediaImage';
import { ImageLightboxState } from './MediaLightbox';

interface CraftGallerySectionProps {
  onPlayVideo: (video: VideoItem) => void;
  onOpenImageLightbox: (state: ImageLightboxState) => void;
}

type CraftTab = 'video' | 'poster' | 'website';
type VideoFilter = '全部' | '品牌与明星 TVC' | '情感与创意短片' | '4K 产品影片';
type PosterFilter = '全部' | '小米安防' | '米家智能养宠' | '70mai 车载影像';

const VIDEO_FILTERS: VideoFilter[] = [
  '全部',
  '品牌与明星 TVC',
  '情感与创意短片',
  '4K 产品影片',
];

const POSTER_FILTERS: PosterFilter[] = [
  '全部',
  '小米安防',
  '米家智能养宠',
  '70mai 车载影像',
];

export function CraftGallerySection({
  onPlayVideo,
  onOpenImageLightbox,
}: CraftGallerySectionProps) {
  const [activeTab, setActiveTab] = useState<CraftTab>('video');
  const [videoFilter, setVideoFilter] = useState<VideoFilter>('全部');
  const [posterFilter, setPosterFilter] = useState<PosterFilter>('全部');

  const filteredVideos =
    videoFilter === '全部'
      ? VIDEO_LIBRARY
      : VIDEO_LIBRARY.filter((v) => v.category === videoFilter);

  const filteredPosters =
    posterFilter === '全部'
      ? POSTER_SHOWCASE
      : POSTER_SHOWCASE.filter((p) => p.series === posterFilter);

  return (
    <section id="craft" className="scroll-mt-20 border-b border-[#232329] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
              VISUAL & FILM CRAFT · 拒绝行活的审美把控
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              从 4A 影视到平面与官网，保持高水准出品底线
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            累计监制 16+ 条品牌影片与 1,000+ 份视觉物料，覆盖影视 TVC、产品主视觉平面与品牌官网 4K 影像平台。
          </p>
        </div>

        {/* Architectural Underline Tabs + Direct Full Archive Verification */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#232329]">
          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="作品形态切换"
          >
            {[
              { id: 'video' as const, label: '影视 TVC 展映', count: VIDEO_LIBRARY.length },
              { id: 'poster' as const, label: '高质感平面视觉', count: POSTER_SHOWCASE.length },
              { id: 'website' as const, label: '品牌官网与 4K 平台', count: WEBSITE_SHOWCASE.length },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3.5 text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    selected ? 'text-white' : 'text-[#8E8E98] hover:text-[#E4E4E7]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`ml-2 font-mono text-xs tabular-nums ${
                      selected ? 'text-[#FF2E54]' : 'text-[#71717A]'
                    }`}
                  >
                    {String(tab.count).padStart(2, '0')}
                  </span>
                  {selected && (
                    <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#FF2E54]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pb-3">
            {activeTab === 'video' && (
              <a
                href={PORTFOLIO_LINKS.videoTvc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                全部 17 条影视作品
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {activeTab === 'poster' && (
              <>
                <a
                  href={PORTFOLIO_LINKS.posters}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
                >
                  全部 103 张平面海报
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PORTFOLIO_LINKS.productDetails3d}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors duration-150"
                >
                  电商详情 3D 展台
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </>
            )}
            {activeTab === 'website' && (
              <a
                href={PORTFOLIO_LINKS.brandWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                70mai 品牌官网专题
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* TAB 1: VIDEO SHOWREEL */}
        {activeTab === 'video' && (
          <div key="tab-video" className="animate-panel-settle mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="影片分类筛选"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#232329] bg-[#111114] p-1"
              >
                {VIDEO_FILTERS.map((cat) => {
                  const active = videoFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVideoFilter(cat)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-white text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-[#8E8E98] tabular-nums">
                {String(filteredVideos.length).padStart(2, '0')} 条精选成片
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.map((video) => (
                <article
                  key={video.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] hover:border-[#3F3F46] transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() => onPlayVideo(video)}
                    className="relative aspect-video w-full overflow-hidden bg-[#09090B] text-left cursor-pointer"
                    aria-label={`播放视频：${video.title}`}
                  >
                    <MediaImage
                      src={video.cover}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/60 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#FF2E54] group-hover:bg-[#FF2E54]">
                      <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                    </span>
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 font-mono text-[11px] text-[#E4E4E7]">
                      <span className="truncate">{video.brand}</span>
                      <span className="shrink-0 text-[#D4D4D8]">{video.resolutionLabel}</span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {video.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#FF2E54]">{video.role}</p>
                      <p className="mt-2.5 text-xs leading-[1.75] text-[#A1A1AA]">
                        {video.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: POSTER GALLERY */}
        {activeTab === 'poster' && (
          <div key="tab-poster" className="animate-panel-settle mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="平面系列筛选"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#232329] bg-[#111114] p-1"
              >
                {POSTER_FILTERS.map((series) => {
                  const active = posterFilter === series;
                  return (
                    <button
                      key={series}
                      type="button"
                      onClick={() => setPosterFilter(series)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-white text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {series}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-[#8E8E98] tabular-nums">
                {String(filteredPosters.length).padStart(2, '0')} 张高清精选
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {filteredPosters.map((poster, index) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() =>
                    onOpenImageLightbox({
                      items: filteredPosters.map((p) => ({
                        src: p.src,
                        caption: p.title,
                        meta: `${p.series} · ${p.product}`,
                      })),
                      index,
                    })
                  }
                  className="group relative flex flex-col overflow-hidden rounded-xl border border-[#232329] bg-[#111114] text-left hover:border-[#52525B] transition-colors duration-150 cursor-zoom-in"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#09090B]">
                    <MediaImage
                      src={poster.thumb}
                      alt={poster.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-1 text-xs font-medium text-[#E4E4E7]">
                      {poster.product}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[#8E8E98]">
                      {poster.series}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BRAND WEBSITE & 4K PLATFORM */}
        {activeTab === 'website' && (
          <div key="tab-website" className="animate-panel-settle mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WEBSITE_SHOWCASE.map((site, index) => (
              <article
                key={site.id}
                className="group overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] hover:border-[#3F3F46] transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenImageLightbox({
                      items: WEBSITE_SHOWCASE.map((s) => ({
                        src: s.src,
                        caption: s.title,
                        meta: s.subtitle,
                      })),
                      index,
                    })
                  }
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] cursor-zoom-in"
                >
                  <MediaImage
                    src={site.preview}
                    alt={site.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-white">{site.title}</h3>
                  <p className="mt-2 text-xs leading-[1.75] text-[#A1A1AA]">
                    {site.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
