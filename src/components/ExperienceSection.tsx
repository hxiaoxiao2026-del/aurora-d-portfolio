import { ArrowUpRight } from 'lucide-react';
import { CLIENT_LOGOS, EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { MediaImage } from './MediaImage';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-[#232329] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
              CAREER ARCHIVE · 2018 — 2026
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              8 年甲乙方完整履历：懂大厂生态，也懂 4A 创意工业
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
            8 年以上品牌创意与内容 · 5 年以上消费科技与智能硬件
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mt-12 space-y-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-[#232329] bg-[#111114] p-6 transition-colors duration-200 hover:border-[#3F3F46] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Period & Company Column */}
                <div className="lg:col-span-4 lg:border-r lg:border-[#232329] lg:pr-8">
                  <p className="font-mono text-xs text-[#FF2E54] tabular-nums">
                    {exp.index} · {exp.period}
                  </p>
                  <h3 className="mt-2.5 text-xl font-semibold text-white">
                    {exp.company}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#E4E4E7]">{exp.role}</p>
                  <p className="mt-3 text-xs leading-[1.8] text-[#A1A1AA]">
                    {exp.summary}
                  </p>

                  <p className="mt-4 border-t border-[#232329] pt-4 text-xs leading-relaxed text-[#8E8E98]">
                    {exp.keywords.join(' · ')}
                  </p>
                </div>

                {/* Right Duties & Verified Outcomes */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-8">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {exp.responsibilities.map((resp) => (
                      <div key={resp.title}>
                        <h4 className="text-sm font-semibold text-white">{resp.title}</h4>
                        <p className="mt-1.5 text-xs leading-[1.8] text-[#A1A1AA]">
                          {resp.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Verified Outcomes Strip */}
                  <div className="grid grid-cols-1 gap-4 border-t border-[#232329] pt-5 sm:grid-cols-3">
                    {exp.outcomes.map((out) => (
                      <div key={out.metric} className="flex flex-col justify-between">
                        <div>
                          <p className="font-mono text-sm font-semibold text-white tabular-nums">
                            {out.metric}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#8E8E98]">
                            {out.desc}
                          </p>
                        </div>
                        {out.proofUrl && out.proofLabel && (
                          <a
                            href={out.proofUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/out mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#FF2E54] hover:text-white transition-colors duration-150"
                          >
                            {out.proofLabel}
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/out:translate-x-0.5 group-hover/out:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Client Brand Wall — Toned Down Stone Surfaces for Dark-Mode Visual Cohesion */}
        <div className="mt-12 rounded-2xl border border-[#232329] bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">历任服务及合作品牌</h3>
            <span className="text-xs text-[#8E8E98]">
              横跨消费科技、快消日化、国民家电、物流与高端制造
            </span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {CLIENT_LOGOS.map((brand) => (
              <div
                key={brand.name}
                className="group flex h-16 items-center justify-center rounded-xl border border-[#27272A] bg-[#E4E4E7]/90 px-4 py-3 transition-colors duration-150 hover:bg-white"
                title={brand.name}
              >
                <MediaImage
                  src={brand.src}
                  alt={brand.name}
                  fallbackLabel={brand.name}
                  className="max-h-7 w-auto max-w-full object-contain opacity-85 transition-opacity duration-150 group-hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Education Block */}
        <div className="mt-6 rounded-2xl border border-[#232329] bg-[#111114] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="flex items-center gap-4 lg:col-span-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#27272A] bg-[#F4F4F5] p-2">
                <MediaImage
                  src={EDUCATION.logo}
                  alt={EDUCATION.school}
                  fallbackLabel="南昌大学"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs text-[#FF2E54] tabular-nums">
                  EDUCATION · {EDUCATION.period}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {EDUCATION.school}
                </h3>
                <p className="text-xs text-[#A1A1AA]">{EDUCATION.major}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#232329] pt-5 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="font-mono text-xs font-semibold text-white tabular-nums">
                  {EDUCATION.gpa}
                </p>
                <p className="mt-1 text-xs text-[#8E8E98]">专业成绩排名</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-white tabular-nums">
                  {EDUCATION.awardsCount}
                </p>
                <p className="mt-1 text-xs text-[#8E8E98]">{EDUCATION.honor}</p>
              </div>
              <div>
                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  核心修读：{EDUCATION.courses.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
