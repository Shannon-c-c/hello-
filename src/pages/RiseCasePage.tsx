import { useEffect } from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';
import SectionLabel from '../components/SectionLabel';
import { RISE_METRIC_GROUPS } from '../data/portfolioData';

export default function RiseCasePage() {
  useEffect(() => {
    document.title = 'Rise备课系统 — 程川 Shannon';
  }, []);

  return (
    <CaseStudyLayout
      meta="2023.10 — 2025.03 · AI产品经理兼项目经理"
      title="Rise备课系统"
      subtitle="贯通备课、教学、评估与复盘的教学数字化系统"
      outcomes={[
        { value: '53%', label: '备课效率提升' },
        { value: '9堂 → 58堂', label: '每周评估课堂' },
        { value: '50%', label: '巡课人力成本节省' },
      ]}
      otherCaseLabel="上一案例：企业智能员工小R →"
      otherCaseTo="/projects/xiaor"
    >
      {/* 01 项目摘要 */}
      <section id="sec-01" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          01 项目摘要
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          贯通备课 → 教学 → 评估 → 复盘 → 管理的业务闭环，服务教研、教师与教学管理者。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md border border-border bg-card rounded-lg p-6">
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              核心定位
            </span>
            <span className="font-body text-body font-medium text-foreground">教学数字化闭环</span>
          </div>
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              服务对象
            </span>
            <span className="font-body text-body font-medium text-foreground">
              教研、教师与教学管理者
            </span>
          </div>
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              担任角色
            </span>
            <span className="font-body text-body font-medium text-foreground">
              AI产品经理兼项目经理
            </span>
          </div>
        </div>
      </section>

      {/* 02 背景与用户 */}
      <section id="sec-02" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          02 背景与用户
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-4">
          教研、教师与教学管理者之间的教学环节长期割裂，人工协调与巡课成本居高不下。
        </p>
        <p className="font-body text-body text-muted-foreground text-pretty">
          课前备课、课堂交付、课堂评估与课后复盘原本分散在独立步骤中，依赖大量人工传递与线下巡课，教学质量评估覆盖面有限，管理成本高。
        </p>
      </section>

      {/* 03 目标与约束 */}
      <section id="sec-03" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          03 目标与约束
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          构建从备课到复盘的统一业务工作流，并将 AI 课堂分析作为闭环中的核心能力嵌入。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          <div className="border border-border bg-card rounded-lg p-6">
            <span className="block font-label text-label-mono text-accent mb-2">核心目标</span>
            <p className="font-body text-body text-muted-foreground">
              打通备课、教学、评估与复盘链路，提升教师备课效率与教学评估覆盖率。
            </p>
          </div>
          <div className="border border-border bg-card rounded-lg p-6">
            <span className="block font-label text-label-mono text-accent mb-2">关键约束</span>
            <p className="font-body text-body text-muted-foreground">
              教研、教师与教学管理者多角色并存，需要统一的业务规则与评分标准。
            </p>
          </div>
        </div>
      </section>

      {/* 04 我的职责 */}
      <section id="sec-04" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          04 我的职责
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          兼任 AI 产品经理与项目经理，统筹 0 到 1 全流程规划、教案结构化与跨团队交付。
        </p>
        <ul className="space-y-3 border-t border-border pt-5">
          {[
            '多角色需求调研，梳理教研、教师与教学管理者核心诉求。',
            '0 到 1 全流程产品规划，覆盖备课、教学、评估与复盘环节。',
            '推动教案结构化改造，为系统流转与 AI 分析奠定数据基础。',
            '协同算法团队推进音频预处理、语音识别与大模型教学分析集成。',
            '持续迭代业务规则与评分标准，保障评估结果贴合教学实际。',
            '统筹跨团队项目排期与上线交付。',
          ].map((item) => (
            <li key={item} className="flex gap-3 font-body text-body text-foreground">
              <span className="font-label text-label-mono text-accent pt-1.5">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="font-body text-body-sm text-muted-foreground mt-4">
          注：算法与工程实现由合作团队协同完成。
        </p>
      </section>

      {/* 05 关键产品决策 */}
      <section id="sec-05" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          05 关键产品决策
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          围绕业务闭环、评分基准与多角色协作确立三项核心产品原则。
        </p>
        <div className="space-y-4">
          {[
            {
              label: '原则 01',
              text: '围绕完整业务闭环组织产品架构，AI 课堂分析作为闭环中的一项能力嵌入实际教学流。',
            },
            {
              label: '原则 02',
              text: '以人工评分为基准持续迭代业务规则与评分标准；AI 与人工评分一致度提升 46%。',
            },
            {
              label: '原则 03',
              text: '从多角色真实工作诉求出发设计产品，推动教研、技术与业务团队高效协同交付。',
            },
          ].map((item) => (
            <article
              key={item.label}
              className="bg-card border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(26,26,26,0.04)]"
            >
              <span className="block font-label text-label-mono text-accent mb-2">
                {item.label}
              </span>
              <p className="font-body text-body text-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 06 方案与流程 */}
      <section id="sec-06" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          06 方案与流程
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          以结构化教案为起点，串联课前、课中、评估与课后管理的全链路。
        </p>

        <div className="border border-border bg-card rounded-lg p-5 md:p-6 mb-3">
          <div className="flex items-center justify-between gap-2 mb-5">
            <h3 className="font-title text-h3 text-foreground">教学业务闭环示意</h3>
            <span className="font-label text-label-mono text-muted-foreground px-2.5 py-1 rounded border border-border bg-muted shrink-0">
              方案示意
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 items-center text-center mb-4">
            <div className="p-3 rounded border border-border bg-background font-body text-body-sm text-foreground">
              教案结构化
            </div>
            <div className="p-3 rounded border border-border bg-background font-body text-body-sm text-foreground">
              课前备课
            </div>
            <div className="p-3 rounded border border-border bg-background font-body text-body-sm text-foreground">
              课堂教学
            </div>
            <div className="p-3 rounded border border-accent bg-muted font-body text-body-sm font-medium text-foreground">
              课堂评估
            </div>
            <div className="p-3 rounded border border-border bg-background font-body text-body-sm text-foreground">
              课后复盘
            </div>
            <div className="p-3 rounded border border-border bg-background font-body text-body-sm text-foreground">
              教学管理
            </div>
          </div>

          <div className="p-4 rounded border border-border bg-muted/60">
            <span className="block font-label text-label-mono text-accent mb-2">
              课堂评估内部环节
            </span>
            <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr_auto_1.4fr_auto_1.2fr] gap-2 items-stretch md:items-center text-center">
              <div className="p-2 rounded border border-border bg-card font-body text-body-sm">
                音频预处理
              </div>
              <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
                →
              </span>
              <div className="p-2 rounded border border-border bg-card font-body text-body-sm">
                语音识别
              </div>
              <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
                →
              </span>
              <div className="p-2 rounded border border-border bg-card font-body text-body-sm">
                大模型教学分析与评分
              </div>
              <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
                →
              </span>
              <div className="p-2 rounded border border-border bg-card font-body text-body-sm">
                规则比对与反馈
              </div>
            </div>
          </div>
        </div>
        <p className="font-body text-body-sm text-muted-foreground">
          示意业务闭环，AI 课堂分析为其中的能力，不代表原系统的实际部署架构。
        </p>
      </section>

      {/* 07 评测与迭代 */}
      <section id="sec-07" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          07 评测与迭代
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-4">
          将 AI 评分结果与资深教研及人工评分进行持续比对，不断校准评分标准与业务规则。
        </p>
        <div className="border border-border bg-muted/50 rounded-lg p-6 font-body text-body text-foreground">
          AI 评分输出 → 人工评分比对 → 差异归因 → 评分标准与规则迭代 → 效果回归验证
        </div>
      </section>

      {/* 08 结果与指标 */}
      <section id="sec-08" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          08 结果与指标
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          在备课效率、课堂评估规模及教学管理成本方面带来显著改善，并扩展至测评与体验课场景。
        </p>

        <div className="w-full space-y-8">
          {RISE_METRIC_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-label text-label-mono uppercase text-muted-foreground mb-3">
                {group.title}
              </h3>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th
                      scope="col"
                      className="py-3 pr-4 font-label text-label-mono text-muted-foreground font-medium w-[55%]"
                    >
                      指标
                    </th>
                    <th
                      scope="col"
                      className="py-3 pl-4 font-label text-label-mono text-muted-foreground font-medium"
                    >
                      结果
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="border-b border-border">
                      <td className="py-3.5 pr-4 font-body text-body text-foreground">
                        {row.label}
                      </td>
                      <td className="py-3.5 pl-4 font-body text-body font-medium text-foreground tabular-nums">
                        {row.result}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>
    </CaseStudyLayout>
  );
}
