import { ArrowUpRight } from 'lucide-react';
import { CAPABILITY_PILLARS, CaseStudy, FEATURED_CASES, PORTFOLIO_LINKS } from '../data/portfolioData';

interface CapabilityFitSectionProps {
  onSelectCase: (caseStudy: CaseStudy) => void;
}

export function CapabilityFitSection({ onSelectCase }: CapabilityFitSectionProps) {
  return (
    <section
      id="fit"
      className="scroll-mt-20 border-b border-[#232329] bg-[#0C0C0F] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
              CORE CAPABILITIES · 核心能力
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              从情绪洞察到爆款落地，我的四项核心能力
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] md:text-right">
              专注内容传播策划、0–100 项目统筹、高水准视听审美把控与数据复盘沉淀，持续交付兼具声量与转化的品牌案例。
            </p>
            <a
              href={PORTFOLIO_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#FF2E54] hover:text-white transition-colors duration-150"
            >
              作品集
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#232329] bg-[#232329] lg:grid-cols-2">
          {CAPABILITY_PILLARS.map((pillar) => {
            const matchedCase = FEATURED_CASES.find((c) => c.id === pillar.caseAnchorId);

            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between bg-[#111114] p-6 transition-colors duration-150 hover:bg-[#141418] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#FF2E54] tabular-nums">
                      CAPABILITY {pillar.index}
                    </span>
                    {matchedCase && (
                      <button
                        type="button"
                        onClick={() => onSelectCase(matchedCase)}
                        className="text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors duration-150 cursor-pointer"
                      >
                        查看代表案例 →
                      </button>
                    )}
                  </div>

                  <p className="mt-3 text-xs font-medium text-[#8E8E98]">
                    {pillar.jdRequirement}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
                    {pillar.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.85] text-[#A1A1AA]">
                    {pillar.statement}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#232329] pt-5">
                  <p className="text-xs font-medium leading-relaxed text-[#E4E4E7]">
                    {pillar.keyProof}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E98]">
                      关联作品
                    </span>
                    {pillar.evidenceLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ))}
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
