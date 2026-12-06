import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Expand, Play, ShieldAlert } from 'lucide-react';
import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import {
  A810_DECISIONS,
  A810_RESEARCH_SLIDES,
  AI_WORKFLOW_MODULES,
  FLORA_AI_SHOWCASE,
  GTM_OPERATING_PHASES,
  MARKETING_STRATEGY_SLIDES,
  NARRATIVE_LAYERS,
  PORTFOLIO_LINKS,
} from '../data/portfolioData';
import { FeederVibeDemo } from './FeederVibeDemo';
import { MediaImage } from './MediaImage';
import { ImageLightboxState } from './MediaLightbox';

interface MethodologySectionProps {
  onOpenImageLightbox: (state: ImageLightboxState) => void;
}

type MethodTab = 'operating' | 'ai' | 'feeder' | 'a810' | 'strategy';

const METHOD_TABS: { id: MethodTab; label: string }[] = [
  { id: 'operating', label: '0–100 操盘与三端叙事' },
  { id: 'ai', label: 'AI 工作流与 FLORA 实作' },
  { id: 'feeder', label: '喂食器 2 · Vibe Coding' },
  { id: 'a810', label: 'A810 六维上市复盘' },
  { id: 'strategy', label: '全年整合传播与风控' },
];

export function MethodologySection({ onOpenImageLightbox }: MethodologySectionProps) {
  const [activeTab, setActiveTab] = useState<MethodTab>('operating');
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [activeLayerId, setActiveLayerId] = useState(NARRATIVE_LAYERS[0].id);

  // FLORA interactive showcase state
  const floraVideoRef = useRef<HTMLVideoElement | null>(null);
  const [floraSpeed, setFloraSpeed] = useState<0.75 | 1>(1);
  const [activeChapterId, setActiveChapterId] = useState(FLORA_AI_SHOWCASE.chapters[0].id);

  const activePhase = GTM_OPERATING_PHASES[activePhaseIndex] ?? GTM_OPERATING_PHASES[0];
  const activeLayer =
    NARRATIVE_LAYERS.find((layer) => layer.id === activeLayerId) ?? NARRATIVE_LAYERS[0];

  useEffect(() => {
    if (floraVideoRef.current) {
      floraVideoRef.current.playbackRate = floraSpeed;
    }
  }, [floraSpeed, activeTab]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = METHOD_TABS[(idx + 1) % METHOD_TABS.length];
      setActiveTab(next.id);
      document.getElementById(`method-tab-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = METHOD_TABS[(idx - 1 + METHOD_TABS.length) % METHOD_TABS.length];
      setActiveTab(prev.id);
      document.getElementById(`method-tab-${prev.id}`)?.focus();
    }
  };

  const handleJumpChapter = (chapterId: string, time: number) => {
    setActiveChapterId(chapterId);
    const video = floraVideoRef.current;
    if (!video) return;
    video.playbackRate = floraSpeed;
    try {
      video.currentTime = time;
    } catch {
      // Ignore seek error before metadata loads
    }
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Browser autoplay policy fallback
      });
    }
  };

  const handleFloraTimeUpdate = () => {
    const video = floraVideoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let current = FLORA_AI_SHOWCASE.chapters[0].id;
    for (const ch of FLORA_AI_SHOWCASE.chapters) {
      if (t >= ch.time - 0.15) {
        current = ch.id;
      }
    }
    setActiveChapterId(current);
  };

  const handleStepPhase = (delta: number) => {
    setActivePhaseIndex(
      (prev) => (prev + delta + GTM_OPERATING_PHASES.length) % GTM_OPERATING_PHASES.length
    );
  };

  return (
    <section
      id="methodology"
      className="scroll-mt-20 border-b border-[#232329] bg-[#0C0C0F] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
              GTM SYSTEM · AI WORKFLOW · DATA RETROSPECTIVE
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              0–100 操盘体系、AI 创意工作流与数据复盘
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            用清晰的阶段机制和受众转译把创意变成可复制的增长结果，同时将 AI 工作流融入洞察预演与交互实作，保持内容表达的前沿手感。
          </p>
        </div>

        {/* Clean Underline Tabs + Direct Portfolio Proof Link */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#232329]">
          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="操盘体系与复盘分类"
          >
            {METHOD_TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`method-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative pb-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    selected ? 'text-white' : 'text-[#8E8E98] hover:text-[#E4E4E7]'
                  }`}
                >
                  {tab.label}
                  {selected && (
                    <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#FF2E54]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pb-3">
            {activeTab === 'operating' && (
              <a
                href={PORTFOLIO_LINKS.marketingStrategy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                《市场传播策略》全案
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {activeTab === 'feeder' && (
              <a
                href={PORTFOLIO_LINKS.productDetails3d}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                喂食器 2 详情 3D 展台
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {activeTab === 'a810' && (
              <a
                href={PORTFOLIO_LINKS.productPlanning}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                A810 完整研判原案
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {activeTab === 'strategy' && (
              <a
                href={PORTFOLIO_LINKS.marketingStrategy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
              >
                完整 12 页传播策略
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* TAB 1: 0–100 GTM OPERATING SYSTEM + 3-TIER NARRATIVE TRANSLATOR */}
        {activeTab === 'operating' && (
          <div key="panel-operating" className="animate-panel-settle mt-8 space-y-12">
            {/* Part A: Phase 01–04 0–100 Operating System */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-white">
                  0–100 全链路操盘系统：四个关键推进阶段
                </h3>
                <span className="font-mono text-xs text-[#8E8E98]">
                  从情绪洞察立项到跨部门红线交付与长效资产复利
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-t-2xl border border-[#232329] bg-[#232329] sm:grid-cols-2 lg:grid-cols-4">
                {GTM_OPERATING_PHASES.map((phase, idx) => {
                  const isActive = idx === activePhaseIndex;
                  return (
                    <button
                      key={phase.index}
                      type="button"
                      onClick={() => setActivePhaseIndex(idx)}
                      className={`relative flex flex-col items-start p-5 text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#17171C]'
                          : 'bg-[#111114] hover:bg-[#141418]'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-x-0 top-0 h-0.5 bg-[#FF2E54]" />
                      )}
                      <span
                        className={`font-mono text-[11px] tracking-[0.14em] uppercase tabular-nums ${
                          isActive ? 'text-[#FF2E54]' : 'text-[#8E8E98]'
                        }`}
                      >
                        {phase.index}
                      </span>
                      <span className="mt-2 text-base font-semibold text-white">
                        {phase.title}
                      </span>
                      <span className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {phase.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Detail Panel */}
              <div className="overflow-hidden rounded-b-2xl border-x border-b border-[#232329] bg-[#111114]">
                <div
                  key={activePhase.index}
                  className="animate-panel-settle grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF2E54]">
                      {activePhase.index} · {activePhase.subtitle}
                    </p>
                    <h4 className="mt-2 text-xl font-semibold text-white">
                      {activePhase.title}
                    </h4>
                    <p className="mt-3 text-sm leading-[1.85] text-[#D4D4D8]">
                      {activePhase.summary}
                    </p>

                    <div className="mt-5">
                      <a
                        href={activePhase.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF2E54] hover:text-white transition-colors duration-150"
                      >
                        {activePhase.proofLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-7 lg:border-l lg:border-[#232329] lg:pl-8">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                        核心交付物 · STANDARDIZED DELIVERABLES
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {activePhase.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2E54]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#232329] pt-4">
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                        <ShieldAlert className="h-3.5 w-3.5 text-[#FF2E54]" />
                        风控与质量边界
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {activePhase.riskControl}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Linear Phase Progression Bar */}
                <div className="flex items-center justify-between gap-3 border-t border-[#232329] bg-[#0D0D10] px-6 py-3 sm:px-8">
                  <button
                    type="button"
                    onClick={() => handleStepPhase(-1)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    上一阶段
                  </button>
                  <span className="font-mono text-xs text-[#8E8E98] tabular-nums">
                    0{activePhaseIndex + 1} / 0{GTM_OPERATING_PHASES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepPhase(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#FF2E54] transition-colors duration-150 cursor-pointer"
                  >
                    下一阶段
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Part B: 3-Tier Audience Narrative Translator */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-white">
                  三端叙事转译矩阵：拒绝一套通稿打天下
                </h3>
                <span className="font-mono text-xs text-[#8E8E98]">
                  同一核心能力，面向三类受众输出不同情绪钩子与实证路径
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#232329] bg-[#232329] lg:grid-cols-12">
                {/* Left Audience Tier Selector */}
                <div className="flex flex-col divide-y divide-[#232329] bg-[#111114] lg:col-span-4">
                  {NARRATIVE_LAYERS.map((layer, index) => {
                    const selected = layer.id === activeLayer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        className={`relative flex-1 p-5 text-left transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-[#17171C]'
                            : 'bg-[#111114] hover:bg-[#141418]'
                        }`}
                      >
                        {selected && (
                          <span className="absolute inset-y-0 left-0 w-0.5 bg-[#FF2E54]" />
                        )}
                        <p
                          className={`font-mono text-[11px] tabular-nums ${
                            selected ? 'text-[#FF2E54]' : 'text-[#8E8E98]'
                          }`}
                        >
                          TIER 0{index + 1}
                        </p>
                        <p
                          className={`mt-1.5 text-base font-semibold ${
                            selected ? 'text-white' : 'text-[#D4D4D8]'
                          }`}
                        >
                          {layer.tier}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          {layer.focus}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Right Dynamic Narrative Detail */}
                <div
                  key={activeLayer.id}
                  className="animate-panel-settle bg-[#111114] p-6 sm:p-8 lg:col-span-8"
                >
                  <div className="border-b border-[#232329] pb-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF2E54]">
                      受众核心拷问 · AUDIENCE QUESTION
                    </p>
                    <p className="mt-2 font-serif text-lg font-medium leading-relaxed text-white sm:text-xl">
                      {activeLayer.audienceQuestion}
                    </p>
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                        内容转译与沟通策略
                      </p>
                      <p className="mt-2 text-sm leading-[1.85] text-[#D4D4D8]">
                        {activeLayer.strategy}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 border-t border-[#232329] pt-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                          核心实证物料
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#E4E4E7]">
                          {activeLayer.proofAssets}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                          优先触达阵地
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#E4E4E7]">
                          {activeLayer.channels}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[#232329] pt-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E8E98]">
                        核心记忆主张 · KEY MESSAGE
                      </p>
                      <p className="mt-2 font-serif text-base font-semibold text-white">
                        {activeLayer.keyLine}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI WORKFLOW + FLORA INTERACTIVE SHOWCASE */}
        {activeTab === 'ai' && (
          <div key="panel-ai" className="animate-panel-settle mt-8 space-y-10">
            {/* FLORA Live Interactive Showcase */}
            <div className="overflow-hidden rounded-2xl border border-[#232329] bg-[#111114]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Real Self-Filmed Prototype Video + Chapter Jumps */}
                <div className="flex flex-col border-b border-[#232329] bg-[#09090B] lg:col-span-7 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between gap-3 border-b border-[#232329] px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF2E54]">
                        FLORA · AI 交互实作
                      </span>
                      <span className="hidden font-mono text-[11px] text-[#8E8E98] sm:inline">
                        本人出镜实拍 · 1 天 Vibe Coding 完成
                      </span>
                    </div>

                    <div className="flex items-center gap-1 rounded-lg border border-[#232329] bg-[#111114] p-0.5">
                      {([0.75, 1] as const).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setFloraSpeed(rate)}
                          className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors duration-150 cursor-pointer ${
                            floraSpeed === rate
                              ? 'bg-[#FF2E54] text-white'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] w-full bg-black">
                    <video
                      ref={floraVideoRef}
                      src={FLORA_AI_SHOWCASE.videoSrc}
                      poster={FLORA_AI_SHOWCASE.posterSrc}
                      preload="none"
                      controls
                      playsInline
                      onTimeUpdate={handleFloraTimeUpdate}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Interactive Chapter Jump Rail */}
                  <div className="grid grid-cols-1 divide-y divide-[#232329] border-t border-[#232329] bg-[#111114] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {FLORA_AI_SHOWCASE.chapters.map((chapter) => {
                      const isCurrent = activeChapterId === chapter.id;
                      return (
                        <button
                          key={chapter.id}
                          type="button"
                          onClick={() => handleJumpChapter(chapter.id, chapter.time)}
                          className={`flex flex-col items-start p-4 text-left transition-colors duration-150 cursor-pointer ${
                            isCurrent
                              ? 'bg-[#17171C]'
                              : 'bg-[#111114] hover:bg-[#151519]'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span
                              className={`font-mono text-xs tabular-nums ${
                                isCurrent ? 'text-[#FF2E54]' : 'text-[#8E8E98]'
                              }`}
                            >
                              {chapter.timeLabel}
                            </span>
                            <Play
                              className={`h-3 w-3 ${
                                isCurrent ? 'fill-[#FF2E54] text-[#FF2E54]' : 'text-[#8E8E98]'
                              }`}
                            />
                          </div>
                          <p className="mt-1.5 text-xs font-semibold text-white">
                            {chapter.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#A1A1AA]">
                            {chapter.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Grounded AI Practice Notes */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                      {FLORA_AI_SHOWCASE.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.85] text-[#A1A1AA]">
                      {FLORA_AI_SHOWCASE.subtitle}
                    </p>

                    <div className="mt-6 space-y-5 border-t border-[#232329] pt-5">
                      {FLORA_AI_SHOWCASE.practiceNotes.map((note) => (
                        <div key={note.index}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-white">
                              <span className="mr-2 font-mono text-xs text-[#FF2E54] tabular-nums">
                                {note.index}
                              </span>
                              {note.title}
                            </p>
                            <span className="font-mono text-[11px] text-[#8E8E98]">
                              {note.meta}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-[1.8] text-[#A1A1AA]">
                            {note.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Four-Stage AI Creative Workflow Grid */}
            <div>
              <h3 className="text-base font-semibold text-white">
                四步 AI 创意提效工作流：嵌入洞察、预演、复盘与原型落地
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#232329] bg-[#232329] md:grid-cols-2">
                {AI_WORKFLOW_MODULES.map((mod) => (
                  <div
                    key={mod.step}
                    className="bg-[#111114] p-6 transition-colors duration-150 hover:bg-[#141418] sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#FF2E54] tabular-nums">
                        WORKFLOW {mod.step}
                      </span>
                      <span className="font-mono text-xs text-[#8E8E98]">{mod.tools}</span>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold text-white">{mod.title}</h4>
                    <p className="mt-2.5 text-sm leading-[1.85] text-[#A1A1AA]">
                      {mod.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FEEDER 2 VIBE CODING CASE */}
        {activeTab === 'feeder' && (
          <div key="panel-feeder" className="animate-panel-settle mt-8">
            <FeederVibeDemo />
          </div>
        )}

        {/* TAB 4: A810 RETROSPECTIVE */}
        {activeTab === 'a810' && (
          <div key="panel-a810" className="animate-panel-settle mt-8 space-y-10">
            {/* Cross-Diagnosis 4 Decisions */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-white">
                  产品与市场交叉诊断：四个关键复盘决策
                </h3>
                <span className="font-mono text-xs text-[#8E8E98]">
                  先行指标（样片播放/商详访问）与滞后指标（净销量/毛利/退货率）独立验收
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {A810_DECISIONS.map((dec, idx) => (
                  <div
                    key={dec.id}
                    className="rounded-2xl border border-[#232329] bg-[#111114] p-6 transition-colors duration-150 hover:border-[#3F3F46]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[#FF2E54] tabular-nums">
                        DECISION 0{idx + 1} · {dec.tag}
                      </span>
                      <span className="text-[11px] text-[#8E8E98]">{dec.reference}</span>
                    </div>
                    <h4 className="mt-2.5 text-base font-semibold text-white">
                      {dec.title}
                    </h4>

                    <div className="mt-4 space-y-2.5 text-xs leading-[1.75]">
                      <p className="text-[#A1A1AA]">
                        <span className="font-semibold text-[#E4E4E7]">产品侧信号：</span>
                        {dec.productSignal}
                      </p>
                      <p className="text-[#A1A1AA]">
                        <span className="font-semibold text-[#E4E4E7]">传播侧信号：</span>
                        {dec.gtmSignal}
                      </p>
                      <p className="border-t border-[#232329] pt-2.5 text-[#D4D4D8]">
                        <span className="font-semibold text-[#FF2E54]">迭代动作：</span>
                        {dec.action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Authentic Research Deck Slides */}
            <div>
              <h3 className="text-base font-semibold text-white">
                A810 调研与 GTM 策略原案图谱
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {A810_RESEARCH_SLIDES.map((slide, index) => (
                  <article
                    key={slide.id}
                    className="group overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] hover:border-[#3F3F46] transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenImageLightbox({
                          items: A810_RESEARCH_SLIDES.map((s) => ({
                            src: s.src,
                            caption: s.title,
                            meta: `${s.stage} · ${s.summary}`,
                          })),
                          index,
                        })
                      }
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] cursor-zoom-in"
                    >
                      <MediaImage
                        src={slide.preview}
                        alt={slide.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                    <div className="p-5">
                      <p className="font-mono text-[11px] text-[#FF2E54]">{slide.stage}</p>
                      <h4 className="mt-1.5 text-sm font-semibold text-white">
                        {slide.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {slide.summary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: 70MAI ANNUAL INTEGRATED STRATEGY */}
        {activeTab === 'strategy' && (
          <div key="panel-strategy" className="animate-panel-settle mt-8">
            <p className="max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
              以品牌识别体系明确消费、行业渠道和生态三端定位，再用四个季度脉冲式大事件、自媒体矩阵、PR、迈克斯 IP 与 17 场电商节点衔接全年传播，并前置评估落地风控。
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MARKETING_STRATEGY_SLIDES.map((slide, index) => (
                <article
                  key={slide.id}
                  className="group overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] hover:border-[#3F3F46] transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenImageLightbox({
                        items: MARKETING_STRATEGY_SLIDES.map((s) => ({
                          src: s.src,
                          caption: s.title,
                          meta: `${s.stage} · ${s.summary}`,
                        })),
                        index,
                      })
                    }
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#09090B] cursor-zoom-in"
                  >
                    <MediaImage
                      src={slide.preview}
                      alt={slide.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/75 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="p-5">
                    <p className="font-mono text-[11px] text-[#FF2E54]">{slide.stage}</p>
                    <h4 className="mt-1.5 text-sm font-semibold text-white">
                      {slide.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {slide.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
