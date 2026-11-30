import { ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { CASE_STUDY_TOC } from '../data/portfolioData';

interface TopOutcome {
  value: string;
  label: string;
}

interface CaseStudyLayoutProps {
  meta: string;
  title: string;
  subtitle: string;
  notice?: string;
  outcomes: TopOutcome[];
  otherCaseLabel: string;
  otherCaseTo: string;
  children: ReactNode;
}

export default function CaseStudyLayout({
  meta,
  title,
  subtitle,
  notice,
  outcomes,
  otherCaseLabel,
  otherCaseTo,
  children,
}: CaseStudyLayoutProps) {
  const [activeToc, setActiveToc] = useState('sec-01');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let current = 'sec-01';
      for (const item of CASE_STUDY_TOC) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      setActiveToc(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader activeSection="projects" />

      <main className="flex-1 pt-[56px] md:pt-[64px]">
        <div className="max-w-[1120px] mx-auto px-page-margin pt-8 md:pt-10 pb-16 md:pb-20">
          {/* Top back link */}
          <div className="mb-6 md:mb-8">
            <Link
              to="/#projects"
              className="inline-flex items-center min-h-[44px] font-body text-nav text-muted-foreground hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              ← 返回全部项目
            </Link>
          </div>

          {/* Case Study Header */}
          <header className="border-b border-border pb-8 md:pb-10 mb-8 md:mb-12">
            <p className="font-label text-label-mono text-muted-foreground mb-4">{meta}</p>
            <h1 className="font-hero text-hero-mobile md:text-hero text-foreground mb-4 text-balance">
              {title}
            </h1>
            <p className="font-body text-body-lg text-muted-foreground mb-4">{subtitle}</p>
            {notice && (
              <p className="font-body text-body-sm text-muted-foreground bg-muted border border-border rounded px-4 py-2.5 inline-block mb-6 md:mb-8">
                {notice}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-gutter-xl pt-6 md:pt-8 border-t border-border mt-4">
              {outcomes.map((item) => (
                <div key={item.label}>
                  <p className="font-metric text-metric-lg-mobile md:text-metric-lg text-foreground tabular-nums mb-1">
                    {item.value}
                  </p>
                  <p className="font-body text-body-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </header>

          {/* Mobile Collapsible TOC */}
          <div className="lg:hidden mb-8 border border-border rounded-lg bg-card">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              className="w-full flex items-center justify-between px-4 min-h-[44px] font-body text-nav font-medium text-foreground"
            >
              <span>目录</span>
              <span className="text-muted-foreground">{mobileTocOpen ? '▴' : '▾'}</span>
            </button>
            {mobileTocOpen && (
              <nav aria-label="案例目录" className="border-t border-border px-4 py-2 flex flex-col">
                {CASE_STUDY_TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileTocOpen(false)}
                    className={`min-h-[40px] flex items-center font-body text-body-sm transition-colors ${
                      activeToc === item.id
                        ? 'text-accent font-medium'
                        : 'text-muted-foreground hover:text-accent'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          {/* Reading Column + Sticky Right TOC */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,760px)_220px] justify-between gap-gutter-2xl items-start">
            <div className="space-y-12 md:space-y-16">
              {children}

              {/* Bottom Navigation */}
              <nav
                aria-label="案例导航"
                className="pt-8 md:pt-10 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <Link
                  to="/#projects"
                  className="inline-flex items-center min-h-[44px] font-body text-nav text-muted-foreground hover:text-accent hover:underline underline-offset-4"
                >
                  ← 返回全部项目
                </Link>
                <div className="flex flex-wrap items-center gap-6">
                  <Link
                    to={otherCaseTo}
                    className="inline-flex items-center min-h-[44px] font-body text-nav font-medium text-foreground hover:text-accent hover:underline underline-offset-4"
                  >
                    {otherCaseLabel}
                  </Link>
                  <Link
                    to="/#contact"
                    className="inline-flex items-center min-h-[44px] font-body text-nav text-muted-foreground hover:text-accent hover:underline underline-offset-4"
                  >
                    联系我
                  </Link>
                </div>
              </nav>
            </div>

            {/* Sticky Desktop TOC */}
            <aside className="hidden lg:block sticky top-[88px] w-[220px] border-l border-border pl-5">
              <p className="font-label text-label-mono uppercase text-muted-foreground mb-4">目录</p>
              <nav aria-label="案例目录" className="flex flex-col gap-2">
                {CASE_STUDY_TOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`font-body text-body-sm py-1 transition-colors duration-state-change ${
                      activeToc === item.id
                        ? 'text-accent font-medium'
                        : 'text-muted-foreground hover:text-accent'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
