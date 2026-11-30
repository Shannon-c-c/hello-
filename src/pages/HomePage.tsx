import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import SectionLabel from '../components/SectionLabel';
import DodgeField from '../components/daoqiqiuchang';
import TechText from '../components/jishuwenben';
import SideRays from '../components/ceshexian';
import {
  CAPABILITIES,
  METHOD_STEPS,
  MORE_TOB_PRACTICES,
  PROFILE,
  REPRESENTATIVE_OUTCOMES,
  TIMELINE,
} from '../data/portfolioData';

const HOME_SECTIONS = ['hero', 'projects', 'capabilities', 'about', 'contact'];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyErrorKey, setCopyErrorKey] = useState<string | null>(null);

  useEffect(() => {
    document.title = '程川 Shannon — 企业级 AI 产品经理';
  }, []);

  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      for (const id of HOME_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = async (text: string, key: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopyErrorKey(null);
        setCopiedKey(key);
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, 1800);
      } else {
        setCopyErrorKey(key);
      }
    } catch {
      setCopyErrorKey(key);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader activeSection={activeSection} />

      <main className="flex-1 pt-[56px] md:pt-[64px] relative overflow-x-clip">
        {/* Ambient SideRays behind Hero */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-[560px] md:h-[620px] z-0 overflow-hidden"
          aria-hidden="true"
        >
          <SideRays
            rayColor1="#FFC46B"
            rayColor2="#D4A84B"
            origin="top-right"
            speed={2.5}
            intensity={1.6}
            spread={2}
            density={5}
            followMouse
            blend={0.6}
            sharpness={0.5}
            tilt={0}
            falloff={1.6}
            glow={0.9}
            saturation={0.9}
            dust={0}
            mouseInfluence={0.5}
            intro
            lightMode={true}
            opacity={0.55}
          />
        </div>

        {/* #hero */}
        <section
          id="hero"
          className="relative z-10 scroll-mt-[80px] max-w-[1120px] mx-auto px-page-margin pt-10 pb-10 md:pt-16 md:pb-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-gutter-2xl items-center">
            <div>
              <p className="font-label text-label-mono uppercase text-accent mb-5 md:mb-6">
                {PROFILE.eyebrow}
              </p>
              <h1 className="sr-only">{PROFILE.headline}</h1>
              <div className="-ml-[5.26%] w-[105.26%] h-[84px] sm:h-[96px] md:h-[108px] relative mb-4 md:mb-5">
                <TechText
                  text={PROFILE.headline}
                  fontWeight={600}
                  fontSize={52}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  fontFamily='"Playfair Display", "Noto Serif SC", Georgia, serif'
                  letterSpacing={0}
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
                  align="left"
                  draggable
                  sweep
                />
              </div>
              <p className="font-body text-body md:text-body-lg text-muted-foreground mb-7 md:mb-8 text-pretty">
                {PROFILE.intro}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8 md:mb-10">
                {PROFILE.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`px-3.5 py-1.5 rounded-full border border-border bg-card text-foreground ${
                      tag.mono ? 'font-label text-label-mono' : 'font-body text-body-sm'
                    }`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded bg-accent text-accent-foreground font-body text-nav font-medium transition-colors duration-state-change ease-state-change hover:bg-accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  查看项目
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded bg-transparent border border-foreground text-foreground font-body text-nav font-medium transition-colors duration-state-change ease-state-change hover:bg-muted hover:text-accent hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  联系我
                </a>
              </div>
            </div>

            {/* Right column: Serif "S" monogram that dodges the cursor */}
            <div className="hidden md:flex justify-end">
              <div
                className="relative w-full max-w-[240px] h-[290px] border border-border rounded-xl bg-card/40"
                aria-hidden="true"
              >
                <div className="absolute inset-4 border border-border rounded-lg pointer-events-none" />
                <div className="absolute inset-0">
                  <DodgeField fieldHeight={290} patience={3}>
                    <div className="w-[140px] h-[140px] rounded-full border border-border flex items-center justify-center bg-background">
                      <span className="font-hero text-[76px] leading-none text-foreground select-none">
                        S
                      </span>
                    </div>
                  </DodgeField>
                </div>
                <span className="absolute bottom-6 left-0 right-0 text-center font-label text-label-mono uppercase text-muted-foreground pointer-events-none">
                  SHANNON · 2026
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Representative outcomes strip */}
        <section aria-label="代表成果" className="max-w-[1120px] mx-auto px-page-margin">
          <div className="border-y border-border py-8 md:py-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <span className="font-label text-label-mono uppercase text-accent">代表成果</span>
              <span className="font-body text-body-sm text-muted-foreground">
                数据来源：企业智能员工小R
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter-xl">
              {REPRESENTATIVE_OUTCOMES.map((item, idx) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm ${
                    idx < REPRESENTATIVE_OUTCOMES.length - 1
                      ? 'pb-6 border-b border-border md:pb-0 md:border-b-0 md:pr-6 md:border-r'
                      : ''
                  }`}
                >
                  <p className="font-metric text-metric-lg-mobile md:text-metric-lg text-foreground tabular-nums mb-2 transition-colors duration-state-change group-hover:text-accent">
                    {item.value}
                  </p>
                  <p className="font-body text-body font-medium text-foreground mb-1">
                    {item.label}
                  </p>
                  <p className="font-body text-body-sm text-muted-foreground mb-2">{item.note}</p>
                  <p className="font-label text-label-mono text-muted-foreground">{item.source}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* #projects */}
        <section
          id="projects"
          className="scroll-mt-[80px] max-w-[1120px] mx-auto px-page-margin pt-12 md:pt-16"
        >
          <SectionLabel className="mb-8 md:mb-9">SELECTED CASE STUDIES · 精选项目</SectionLabel>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-gutter-xl items-stretch mb-12 md:mb-14">
            {/* Card 1 (flagship) */}
            <article className="h-full bg-card border border-border border-t-2 border-t-accent rounded-lg p-6 md:p-gutter-xl shadow-[0_1px_2px_rgba(26,26,26,0.04)] transition-[border-color,box-shadow] duration-state-change ease-state-change hover:shadow-[0_4px_12px_rgba(26,26,26,0.06)] flex flex-col justify-between">
              <div>
                <header className="mb-4">
                  <p className="font-label text-label-mono text-muted-foreground mb-3">
                    2025.01 — 2026.02 · AI产品经理
                  </p>
                  <h2 className="font-title text-card-title text-foreground mb-2">
                    企业智能员工小R
                  </h2>
                  <p className="font-body text-body text-muted-foreground">
                    企业知识问答、备课与数据查询的一体化智能助手
                  </p>
                </header>

                <div className="my-6 p-4 md:p-5 rounded-md bg-muted border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-label text-label-mono text-muted-foreground">方案示意</span>
                    <span className="font-label text-label-mono text-muted-foreground">
                      RAG + MCP + Agent
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 items-center text-center">
                    <div className="py-2 px-2 rounded border border-border bg-card font-body text-body-sm text-foreground">
                      意图识别
                    </div>
                    <div className="py-2 px-2 rounded border border-accent/40 bg-card font-body text-body-sm text-foreground">
                      RAG / MCP
                    </div>
                    <div className="py-2 px-2 rounded border border-border bg-card font-body text-body-sm text-foreground">
                      结果回复
                    </div>
                  </div>
                </div>

                <p className="font-body text-body-sm text-foreground font-medium tabular-nums mb-4">
                  问答准确率 89% · 问题自助解决率 77% · 新能力上线 14天 → 3天
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {['LLM', 'RAG', 'Agent', 'MCP'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded border border-border bg-background font-label text-label-mono text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="pt-4 border-t border-border">
                <Link
                  to="/projects/xiaor"
                  className="inline-flex items-center min-h-[44px] font-body text-nav font-medium text-foreground transition-colors duration-state-change ease-state-change hover:text-accent hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  查看完整案例 →
                </Link>
              </footer>
            </article>

            {/* Card 2 */}
            <article className="h-full bg-card border border-border rounded-lg p-6 md:p-gutter-xl shadow-[0_1px_2px_rgba(26,26,26,0.04)] transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-accent-secondary hover:shadow-[0_4px_12px_rgba(26,26,26,0.06)] flex flex-col justify-between">
              <div>
                <header className="mb-4">
                  <p className="font-label text-label-mono text-muted-foreground mb-3">
                    2023.10 — 2025.03 · AI产品经理兼项目经理
                  </p>
                  <h2 className="font-title text-card-title text-foreground mb-2">Rise备课系统</h2>
                  <p className="font-body text-body text-muted-foreground">
                    贯通备课、教学、评估与复盘的教学系统
                  </p>
                </header>

                <div className="my-6 p-4 md:p-5 rounded-md bg-muted border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-label text-label-mono text-muted-foreground">方案示意</span>
                    <span className="font-label text-label-mono text-muted-foreground">业务闭环</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 items-center text-center">
                    <div className="py-2 px-1 rounded border border-border bg-card font-body text-body-sm text-foreground">
                      备课
                    </div>
                    <div className="py-2 px-1 rounded border border-border bg-card font-body text-body-sm text-foreground">
                      教学
                    </div>
                    <div className="py-2 px-1 rounded border border-accent/40 bg-card font-body text-body-sm text-foreground">
                      AI评估
                    </div>
                    <div className="py-2 px-1 rounded border border-border bg-card font-body text-body-sm text-foreground">
                      复盘
                    </div>
                  </div>
                </div>

                <p className="font-body text-body-sm text-foreground font-medium tabular-nums mb-4">
                  备课效率提升 53% · 每周评估课堂 9堂 → 58堂 · 巡课人力成本节省 50%
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {['教学数字化', 'AI评估', '多角色协作'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded border border-border bg-background font-body text-body-sm text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="pt-4 border-t border-border">
                <Link
                  to="/projects/rise"
                  className="inline-flex items-center min-h-[44px] font-body text-nav font-medium text-foreground transition-colors duration-state-change ease-state-change hover:text-accent hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  查看完整案例 →
                </Link>
              </footer>
            </article>
          </div>

          {/* Sub-block: 更多 ToB 实践 */}
          <div>
            <h3 className="font-label text-label-mono uppercase text-muted-foreground mb-4">
              更多 ToB 实践
            </h3>
            <div className="border-t border-border">
              {MORE_TOB_PRACTICES.map((item) => (
                <details key={item.title} className="border-b border-border group">
                  <summary className="flex items-center justify-between gap-4 min-h-[44px] py-5 cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <span className="font-title text-h3 text-foreground">{item.title}</span>
                      <span className="font-label text-label-mono text-muted-foreground">
                        {item.meta}
                      </span>
                    </div>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className="shrink-0 text-muted-foreground transition-transform duration-state-change group-open:rotate-180"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <div className="pb-5 md:pr-12">
                    <p className="font-body text-body text-muted-foreground">{item.summary}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* #capabilities */}
        <section
          id="capabilities"
          className="scroll-mt-[80px] max-w-[1120px] mx-auto px-page-margin pt-12 md:pt-16"
        >
          <SectionLabel className="mb-8 md:mb-9">CAPABILITIES &amp; EVIDENCE · 能力与方法</SectionLabel>

          <div className="border-t border-border mb-10 md:mb-12">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="grid grid-cols-1 md:grid-cols-[260px_1fr_auto] gap-3 md:gap-gutter-xl md:items-center py-6 border-b border-border"
              >
                <h3 className="font-title text-h3 text-foreground">{cap.title}</h3>
                <p className="font-body text-body text-muted-foreground">{cap.evidence}</p>
                <Link
                  to={cap.to}
                  className="inline-flex items-center min-h-[44px] font-body text-nav font-medium text-foreground whitespace-nowrap hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  查看证据 →
                </Link>
              </div>
            ))}
          </div>

          {/* Method strip */}
          <div className="border-y border-border py-6 md:py-8 bg-muted/50 px-5 md:px-6 rounded-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              {METHOD_STEPS.map((step, idx) => (
                <div key={step.step} className="contents">
                  <div className="flex items-center gap-3">
                    <span className="font-label text-label-mono text-accent">{step.step}</span>
                    <span className="font-body text-body font-medium text-foreground">
                      {step.label}
                    </span>
                  </div>
                  {idx < METHOD_STEPS.length - 1 && (
                    <span className="hidden md:inline text-muted-foreground" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
            <p className="font-label text-label-mono text-muted-foreground mt-4">
              基于过往项目经验的方法归纳
            </p>
          </div>
        </section>

        {/* #about */}
        <section
          id="about"
          className="scroll-mt-[80px] max-w-[1120px] mx-auto px-page-margin pt-12 md:pt-16"
        >
          <SectionLabel className="mb-8 md:mb-9">ABOUT · 关于我</SectionLabel>

          <p className="font-body text-body md:text-body-lg text-foreground max-w-[760px] mb-10 md:mb-12 text-pretty">
            {PROFILE.aboutIntro}
          </p>

          <div className="border-t border-border">
            {TIMELINE.map((item) => (
              <div
                key={item.period}
                className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 md:gap-gutter-xl py-6 border-b border-border"
              >
                <span className="font-label text-label-mono text-muted-foreground pt-1">
                  {item.period}
                </span>
                <div>
                  <h3 className="font-title text-h3 text-foreground mb-1">{item.companyAndRole}</h3>
                  <p className="font-body text-body text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-muted-foreground">
            <span className="font-body text-body-sm">{PROFILE.education}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="font-body text-body-sm">{PROFILE.certification}</span>
          </div>
        </section>

        {/* #contact */}
        <section
          id="contact"
          className="scroll-mt-[80px] max-w-[1120px] mx-auto px-page-margin pt-12 pb-14 md:pt-16 md:pb-20"
        >
          <SectionLabel className="mb-8 md:mb-9">CONTACT · 联系我</SectionLabel>

          <h2 className="font-h2 text-h2-mobile md:text-h2 text-foreground mb-8">
            {PROFILE.contactLead}
          </h2>

          <div className="border-t border-border max-w-[760px]">
            {/* Email */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-5 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="font-label text-label-mono text-muted-foreground sm:w-24">
                  邮箱
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-body text-body text-foreground hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change select-all break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded border border-border bg-card text-foreground font-body text-body-sm transition-colors duration-state-change ease-state-change hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>
                  {copiedKey === 'email'
                    ? '已复制'
                    : copyErrorKey === 'email'
                      ? '请手动选择复制'
                      : '复制'}
                </span>
              </button>
            </div>

            {/* Phone / WeChat */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-5 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="font-label text-label-mono text-muted-foreground sm:w-24">
                  电话 / 微信
                </span>
                <span className="font-body text-body text-foreground tabular-nums select-all">
                  {PROFILE.phoneWechat}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phoneWechat, 'phone')}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded border border-border bg-card text-foreground font-body text-body-sm transition-colors duration-state-change ease-state-change hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>
                  {copiedKey === 'phone'
                    ? '已复制'
                    : copyErrorKey === 'phone'
                      ? '请手动选择复制'
                      : '复制'}
                </span>
              </button>
            </div>

            {/* GitHub */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-5 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="font-label text-label-mono text-muted-foreground sm:w-24">
                  GitHub
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body text-foreground hover:text-accent hover:underline underline-offset-4 transition-colors duration-state-change"
                >
                  {PROFILE.githubHandle} →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
