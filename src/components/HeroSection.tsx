import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import {
  CANDIDATE_PROFILE,
  HERO_METRICS,
  PORTFOLIO_LINKS,
  VIDEO_LIBRARY,
  VideoItem,
} from '../data/portfolioData';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  onPlayVideo: (video: VideoItem) => void;
}

const MARQUEE_ITEMS = [
  'BRAND CAMPAIGN',
  'VIRAL CONTENT',
  '0–100 EXECUTION',
  'SOCIAL EMOTION',
  '4A TVC CRAFT',
  'DATA RETROSPECTIVE',
  'BRAND IP & 4K PLATFORM',
];

export function HeroSection({ onPlayVideo }: HeroSectionProps) {
  const showreelVideo = VIDEO_LIBRARY[0]; // 70迈 M800 云南色彩之旅

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#232329]">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
                品牌内容创意 · 爆款传播策划 · 0–100 品效合一
              </p>

              <h1 className="mt-5 font-serif text-3xl font-semibold leading-[1.16] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                把社会情绪与产品硬核，变成大众主动传播的爆款内容
              </h1>

              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.85] text-[#A1A1AA] sm:text-base">
                我是黄友情（Aurora），拥有 <span className="font-medium text-white">8 年甲乙方品牌创意与影视内容实战</span>。
                从 4A 广告国民级明星 TVC，到小米生态链主导 11 款 S 级新品从 0–100 上市与千万级 PV 跨界影像破圈——专注用高水准审美拒绝行业行活，用数据复盘沉淀可复制的传播方法论。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-[#232329]/80 pt-6">
              <a
                href="#fit"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#FF2E54] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E11D48] transition-colors duration-150 whitespace-nowrap"
              >
                了解核心能力
                <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => onPlayVideo(showreelVideo)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#2E2E36] bg-[#111114] px-5 py-3 text-sm font-medium text-white hover:border-[#52525B] hover:bg-[#18181D] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current text-[#FF2E54]" />
                播放《云南色彩之旅》1080p
              </button>
              <a
                href={`${PORTFOLIO_LINKS.home}#projects`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 px-2.5 py-2 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors duration-150 whitespace-nowrap"
              >
                完整作品集
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Curated Media Column */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] lg:col-span-5">
            <button
              type="button"
              onClick={() => onPlayVideo(showreelVideo)}
              className="group flex flex-1 flex-col text-left cursor-pointer"
              aria-label="播放代表视频《云南色彩之旅》"
            >
              {/* Clean Unobstructed 16:10 Media Frame (No text colliding with dashcam HUD watermark) */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D10]">
                <MediaImage
                  src="./assets/aistudio/image_57eefd7b.png"
                  alt={showreelVideo.title}
                  eager
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/40 via-transparent to-[#09090B]/15 transition-opacity duration-300 group-hover:opacity-75" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-[#09090B]/70 text-white backdrop-blur-md shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:border-[#FF2E54] group-hover:bg-[#FF2E54]">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                </div>
              </div>

              {/* Dedicated Editorial Film Caption Bar */}
              <div className="flex w-full items-center justify-between gap-3 border-t border-[#232329] bg-[#141418] px-5 py-3.5 transition-colors duration-150 group-hover:bg-[#18181D]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF2E54]">
                    FEATURED FILM · 400W+ PV · 1080p
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    70mai M800 × 数字尾巴《云南色彩之旅》
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#A1A1AA] transition-colors group-hover:text-white">
                  PLAY ↗
                </span>
              </div>
            </button>

            {/* Candidate Identity Strip — Visible Immediately */}
            <div className="flex items-center gap-4 border-t border-[#232329] px-5 py-4">
              <div className="h-13 w-13 shrink-0 overflow-hidden rounded-xl border border-[#27272A] bg-[#18181D]">
                <MediaImage
                  src={CANDIDATE_PROFILE.portrait}
                  alt="黄友情 Aurora 头像"
                  eager
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h2 className="text-sm font-semibold text-white">
                    {CANDIDATE_PROFILE.name} {CANDIDATE_PROFILE.englishName}
                  </h2>
                  <span className="text-xs text-[#52525B]" aria-hidden="true">·</span>
                  <span className="text-xs text-[#A1A1AA]">市场策划主管 / 4A 创意策划</span>
                </div>
                <p className="mt-1 truncate text-xs text-[#A1A1AA]">
                  {CANDIDATE_PROFILE.educationShort} · GPA 3.6/4.0 · 国家级奖项 6 项
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#8E8E98]">
                  {CANDIDATE_PROFILE.location} · 微信/电话 {CANDIDATE_PROFILE.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Verifiable Proof Row */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#232329] bg-[#232329] lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="group flex flex-col justify-between bg-[#111114] p-5 transition-colors duration-150 hover:bg-[#151519] sm:p-6"
            >
              <div>
                <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-2.5 text-sm font-medium leading-snug text-[#E4E4E7]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98]">
                  {metric.source}
                </p>
              </div>
              <a
                href={metric.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                {metric.proofLabel}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="select-none overflow-hidden border-t border-[#232329] bg-[#0C0C0F] py-3">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#8E8E98]">
                {item}
              </span>
              <span className="text-xs text-[#FF2E54]" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
