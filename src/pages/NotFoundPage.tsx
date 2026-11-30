import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import TechText from '../components/jishuwenben';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '未找到该页面 — 程川 Shannon';
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 pt-[56px] md:pt-[64px] flex items-center justify-center px-page-margin">
        <div className="text-center max-w-[480px] py-20 md:py-24">
          <div className="w-full h-[120px] md:h-[150px] relative mb-5">
            <TechText
              text="404"
              fontWeight={600}
              fontSize={120}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
              fontFamily='"Playfair Display", Georgia, serif'
              letterSpacing={-0.05}
              accentColor="#B8860B"
              reach={200}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.5}
              speed={1}
              bounce={0.4}
              selection
              labels
              color="#1A1A1A"
              align="center"
              draggable
              sweep
            />
          </div>
          <div className="w-12 h-px bg-accent mx-auto mb-6" />
          <h1 className="font-h2 text-h2-mobile md:text-h2 text-foreground mb-3">未找到该页面</h1>
          <p className="font-body text-body text-muted-foreground mb-10">
            你访问的链接可能已失效或不存在。
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded bg-accent text-accent-foreground font-body text-nav font-medium transition-colors duration-state-change hover:bg-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              返回首页
            </Link>
            <Link
              to="/#projects"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded bg-transparent border border-foreground text-foreground font-body text-nav font-medium transition-colors duration-state-change hover:bg-muted hover:text-accent hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              查看项目案例
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
