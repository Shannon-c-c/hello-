import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface SiteHeaderProps {
  activeSection?: string;
}

export default function SiteHeader({ activeSection }: SiteHeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isCaseStudy = location.pathname.startsWith('/projects/');
  const currentActive = activeSection ?? (isCaseStudy ? 'projects' : '');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const showBorder = scrolled || isCaseStudy || menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[56px] md:h-[64px] bg-background/95 backdrop-blur-sm transition-[border-color] duration-state-change ease-state-change border-b ${
        showBorder ? 'border-border' : 'border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto h-full px-page-margin flex items-center justify-between">
        <Link
          to="/#hero"
          className="inline-flex items-center gap-3 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
        >
          <span
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center font-hero text-h3 text-foreground leading-none"
            aria-hidden="true"
          >
            S
          </span>
          <span className="font-body text-nav font-medium text-foreground">
            {PROFILE.displayTitle}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="主导航" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <Link
                key={item.id}
                to={item.href}
                className={`inline-flex items-center min-h-[44px] font-body text-nav transition-colors duration-state-change ease-state-change hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive
                    ? 'text-foreground underline decoration-accent decoration-2 underline-offset-8'
                    : 'text-muted-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
          className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="移动端主导航"
          className="md:hidden bg-background border-b border-border px-page-margin py-3 flex flex-col"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <Link
                key={item.id}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className={`inline-flex items-center min-h-[44px] font-body text-nav border-b border-border/60 last:border-b-0 transition-colors duration-state-change hover:text-accent ${
                  isActive ? 'text-accent font-medium' : 'text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
