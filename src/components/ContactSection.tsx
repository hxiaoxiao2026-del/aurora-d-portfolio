import { ArrowUp, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CANDIDATE_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'wechat' | 'email' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (field: 'wechat' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2400);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormNotice('请填写您的称呼与面谈或合作意向。');
      return;
    }

    const subject = encodeURIComponent(
      `[作品集面试/合作联系] ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `称呼：${senderName.trim()}\n联系邮箱：${senderEmail.trim() || '未填写'}\n\n沟通内容：\n${message.trim()}`
    );
    setFormNotice('已为您生成邮件草稿，正在唤起本地邮件客户端确认发送。');
    window.location.href = `mailto:${CANDIDATE_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="scroll-mt-20 bg-[#09090B] pt-16 pb-12 sm:pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Closing Statement & Unified Architectural Contact List */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF2E54]">
                CONTACT · 联系我
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                以策略洞察为骨，让品牌声量自有回响
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-[1.85] text-[#A1A1AA]">
                常驻上海，对品牌内容创意、爆款事件策划、影视 TVC 与抖音/小红书整合传播抱有长期热忱。欢迎随时联系安排面谈，或进一步交流完整项目原案与复盘细节。
              </p>
            </div>

            {/* Unified Hairline-Divided Direct Contact Block */}
            <div className="mt-8 divide-y divide-[#232329] overflow-hidden rounded-2xl border border-[#232329] bg-[#111114]">
              <div className="flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-[#141418]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E98]">
                    移动电话
                  </p>
                  <p className="mt-0.5 font-mono text-base font-medium text-white tabular-nums">
                    {CANDIDATE_PROFILE.phone}
                  </p>
                </div>
                <a
                  href={`tel:${CANDIDATE_PROFILE.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF2E54] hover:text-[#FF2E54] transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" />
                  拨打电话
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-[#141418]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E98]">
                    微信号（同手机）
                  </p>
                  <p className="mt-0.5 font-mono text-base font-medium text-white tabular-nums">
                    {CANDIDATE_PROFILE.wechat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('wechat', CANDIDATE_PROFILE.wechat)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF2E54] hover:text-[#FF2E54] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  {copiedField === 'wechat' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      已复制微信号
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      复制微信号
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#141418]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8E98]">
                    电子邮箱
                  </p>
                  <p className="mt-0.5 truncate font-mono text-base font-medium text-white">
                    {CANDIDATE_PROFILE.email}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy('email', CANDIDATE_PROFILE.email)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-3 py-2 text-xs font-medium text-[#D4D4D8] hover:border-[#52525B] hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        复制邮箱
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${CANDIDATE_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF2E54] hover:text-[#FF2E54] transition-colors duration-150 whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    发送邮件
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Interview Message Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#232329] bg-[#111114] p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-white">预约面谈或留言</h3>
              <p className="mt-1.5 text-xs text-[#A1A1AA]">
                简要填写联系信息与沟通意向，提交后将打开邮件应用确认发送。
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    您的称呼 *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="您的姓名或称呼"
                    className="mt-1.5 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#FF2E54] focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    联系邮箱（选填）
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#FF2E54] focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    沟通或面谈内容 *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="欢迎简要告知岗位方向、合作想法或可安排的面谈时间…"
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#FF2E54] focus:outline-none transition-colors duration-150"
                  />
                </div>

                {formNotice && (
                  <p className="text-xs text-[#E4E4E7]">{formNotice}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF2E54] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E11D48] transition-colors duration-150 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  通过邮件发送
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#232329] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#8E8E98]">
            © 2026 黄友情 AURORA · BRAND CREATIVE · VIRAL CONTENT · AI WORKFLOW
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-white transition-colors duration-150"
          >
            返回顶部
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
