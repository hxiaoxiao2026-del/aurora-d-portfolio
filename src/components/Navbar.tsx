import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { id: 'fit', href: '#fit', label: '核心能力' },
  { id: 'cases', href: '#cases', label: '代表案例' },
  { id: 'craft', href: '#craft', label: '影视觉展' },
  { id: 'methodology', href: '#methodology', label: '操盘与 AI' },
  { id: 'experience', href: '#experience', label: '工作履历' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScrollProgress(ratio);

      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }

      const offset = 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#232329]/80 bg-[#09090B]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="text-base font-bold tracking-tight text-white">
            黄友情
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA] group-hover:text-white transition-colors duration-150">
            AURORA
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="主导航">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#FF2E54] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#FF2E54] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E11D48] transition-colors duration-150"
          >
            联系我
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] text-[#D4D4D8] hover:text-white hover:border-[#3F3F46] cursor-pointer"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle 1px Reading Progress Hairline (Compositor-Only transform) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#FF2E54]/70"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#232329] bg-[#09090B]/98 px-5 py-4 backdrop-blur-md">
          <nav className="flex flex-col gap-1" aria-label="移动端导航">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#17171C] text-white'
                      : 'text-[#D4D4D8] hover:bg-[#141418] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#FF2E54] px-4 py-3 text-sm font-semibold text-white"
            >
              联系我
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
