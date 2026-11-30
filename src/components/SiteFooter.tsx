import { Link } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-[1120px] mx-auto px-page-margin py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <span className="font-body text-nav font-medium text-foreground">
            {PROFILE.nameZh} · {PROFILE.nameEn}
          </span>

          <nav aria-label="页脚导航" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="font-body text-body-sm text-muted-foreground hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-body-sm text-muted-foreground">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change"
            >
              {PROFILE.email}
            </a>
            <span className="tabular-nums">{PROFILE.phoneWechat}</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change"
            >
              GitHub
            </a>
          </div>
        </div>

        <p className="font-label text-label-mono text-muted-foreground">{PROFILE.copyright}</p>
      </div>
    </footer>
  );
}
