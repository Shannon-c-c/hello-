import { useEffect } from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';
import SectionLabel from '../components/SectionLabel';
import { XIAOR_METRIC_GROUPS } from '../data/portfolioData';

export default function XiaoRCasePage() {
  useEffect(() => {
    document.title = '企业智能员工小R — 程川 Shannon';
  }, []);

  return (
    <CaseStudyLayout
      meta="2025.01 — 2026.02 · AI产品经理 · 企业内部产品 · 案例展示"
      title="企业智能员工小R"
      subtitle="从企业知识问答到跨系统任务执行"
      notice="本案例为企业内部产品的案例展示，不提供在线体验或原系统入口。"
      outcomes={[
        { value: '81% → 89%', label: '问答准确率' },
        { value: '63% → 77%', label: '问题自助解决率' },
        { value: '14天 → 3天', label: '新能力上线周期' },
      ]}
      otherCaseLabel="下一案例：Rise备课系统 →"
      otherCaseTo="/projects/rise"
    >
      {/* 01 项目摘要 */}
      <section id="sec-01" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          01 项目摘要
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          企业知识问答、备课与数据查询的一体化智能助手，面向销售、顾问与教师提供统一工作入口。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md border border-border bg-card rounded-lg p-6">
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              核心定位
            </span>
            <span className="font-body text-body font-medium text-foreground">一体化智能助手</span>
          </div>
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              服务对象
            </span>
            <span className="font-body text-body font-medium text-foreground">
              销售、顾问与教师
            </span>
          </div>
          <div>
            <span className="block font-label text-label-mono text-muted-foreground mb-1">
              担任角色
            </span>
            <span className="font-body text-body font-medium text-foreground">AI产品经理</span>
          </div>
        </div>
      </section>

      {/* 02 背景与用户 */}
      <section id="sec-02" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          02 背景与用户
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-4">
          覆盖 3000+ 名员工，其中包含 2000+ 名一线教师，解决多角色日常高频信息检索与事务处理效率问题。
        </p>
        <p className="font-body text-body text-muted-foreground text-pretty">
          项目启动前，销售、顾问与教师团队在日常工作中面临售前资料分散、知识检索慢、备课准备耗时以及跨系统数据需要人工汇总等痛点，亟需统一的智能化工作入口。
        </p>
      </section>

      {/* 03 目标与约束 */}
      <section id="sec-03" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          03 目标与约束
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          将知识检索、售前资料查找、备课辅助与数据查询收敛至单一智能助手，减少人工检索与重复汇总。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          <div className="border border-border bg-card rounded-lg p-6">
            <span className="block font-label text-label-mono text-accent mb-2">核心目标</span>
            <p className="font-body text-body text-muted-foreground">
              打通问答与工具调用链路，提升一线人员问题自助解决率与常规事务处理效率。
            </p>
          </div>
          <div className="border border-border bg-card rounded-lg p-6">
            <span className="block font-label text-label-mono text-accent mb-2">关键约束</span>
            <p className="font-body text-body text-muted-foreground">
              知识内容需严格受角色权限控制，并通过版本化更新机制保持内容时效性。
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
          负责从多角色调研、知识资产治理、意图与 Agent 架构设计到评测闭环的全链路产品工作。
        </p>
        <ul className="space-y-3 border-t border-border pt-5">
          <li className="flex gap-3 font-body text-body text-foreground">
            <span className="font-label text-label-mono text-accent pt-1.5">·</span>
            <span>
              <strong className="font-semibold">多角色调研：</strong>
              访谈 100+ 销售与顾问，以及 100+ 教师及教学管理者，识别高频问答与工具诉求。
            </span>
          </li>
          <li className="flex gap-3 font-body text-body text-foreground">
            <span className="font-label text-label-mono text-accent pt-1.5">·</span>
            <span>
              <strong className="font-semibold">知识体系设计：</strong>
              梳理 300+ 份多源文档；定义分块策略、元数据、标签体系、权限控制与版本更新规则。
            </span>
          </li>
          <li className="flex gap-3 font-body text-body text-foreground">
            <span className="font-label text-label-mono text-accent pt-1.5">·</span>
            <span>
              <strong className="font-semibold">意图与任务设计：</strong>
              定义 12 类意图；设计问答、工具调用与兜底处理路径，通过多轮追问补齐缺失信息。
            </span>
          </li>
          <li className="flex gap-3 font-body text-body text-foreground">
            <span className="font-label text-label-mono text-accent pt-1.5">·</span>
            <span>
              <strong className="font-semibold">工具与复杂任务：</strong>
              推动可复用业务接口的 MCP 封装；设计 Coordinator—Planner—Executor 协作机制。
            </span>
          </li>
          <li className="flex gap-3 font-body text-body text-foreground">
            <span className="font-label text-label-mono text-accent pt-1.5">·</span>
            <span>
              <strong className="font-semibold">评测闭环建设：</strong>
              建立业务样本评测集与 Bad Case 回流机制，驱动效果持续迭代。
            </span>
          </li>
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
          围绕检索精度、响应成本与能力复用三个核心瓶颈做出架构取舍。
        </p>
        <div className="space-y-4">
          {[
            {
              problem: '单一语义检索在专有名词与精确匹配场景下表现不足。',
              solution: '采用混合检索与重排序策略，结合元数据过滤。',
              result: '检索与问答准确率显著提升，详见 08 指标表。',
            },
            {
              problem: '常规高频问答需要更快、更低成本的响应体验。',
              solution: '设计缓存、高频QA与 RAG 分层路由机制。',
              result: '常规问答稳定控制在 2秒以内响应。',
            },
            {
              problem: '不同业务系统的能力接入存在大量重复开发。',
              solution: '通过 MCP 协议封装标准化、可复用的业务工具。',
              result: '新能力上线周期由 14天缩短至 3天。',
            },
          ].map((card, idx) => (
            <article
              key={idx}
              className="bg-card border border-border rounded-lg p-6 shadow-[0_1px_2px_rgba(26,26,26,0.04)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <div>
                  <span className="block font-label text-label-mono text-muted-foreground mb-1">
                    问题
                  </span>
                  <p className="font-body text-body text-foreground">{card.problem}</p>
                </div>
                <div>
                  <span className="block font-label text-label-mono text-accent mb-1">方案</span>
                  <p className="font-body text-body text-foreground">{card.solution}</p>
                </div>
                <div>
                  <span className="block font-label text-label-mono text-muted-foreground mb-1">
                    结果
                  </span>
                  <p className="font-body text-body text-muted-foreground">{card.result}</p>
                </div>
              </div>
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
          通过意图路由分流常规问答与工具调用，并以多角色协作完成复杂跨系统任务。
        </p>

        {/* Diagram A */}
        <div className="border border-border bg-card rounded-lg p-5 md:p-6 mb-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-title text-h3 text-foreground">业务处理与路由示意</h3>
            <span className="font-label text-label-mono text-muted-foreground px-2.5 py-1 rounded border border-border bg-muted shrink-0">
              方案示意
            </span>
          </div>
          <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1.2fr_auto_1.8fr_auto_1fr] gap-2 items-stretch md:items-center">
            <div className="p-3 rounded border border-border bg-background text-center font-body text-body-sm text-foreground">
              用户输入
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="p-3 rounded border border-border bg-background text-center font-body text-body-sm text-foreground">
              意图识别与信息补齐
              <br />
              <span className="text-muted-foreground">（12 类意图）</span>
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="space-y-2">
              <div className="p-2.5 rounded border border-accent/50 bg-muted font-body text-body-sm text-foreground">
                问答（缓存 / 高频QA / RAG 混合检索与重排）
              </div>
              <div className="p-2.5 rounded border border-border bg-background font-body text-body-sm text-foreground">
                工具调用（MCP / Function Calling）
              </div>
              <div className="p-2.5 rounded border border-border bg-background font-body text-body-sm text-muted-foreground">
                兜底处理
              </div>
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="p-3 rounded border border-border bg-background text-center font-body text-body-sm text-foreground">
              结果回复
            </div>
          </div>
          <p className="font-body text-body-sm text-muted-foreground mt-4">
            兜底处理作为意图类型之一展示。
          </p>
        </div>

        {/* Diagram B */}
        <div className="border border-border bg-card rounded-lg p-5 md:p-6 mb-3">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="font-title text-h3 text-foreground">复杂任务协作示意</h3>
            <span className="font-label text-label-mono text-muted-foreground px-2.5 py-1 rounded border border-border bg-muted shrink-0">
              方案示意
            </span>
          </div>
          <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_0.8fr] gap-2 items-stretch md:items-center">
            <div className="p-3 rounded border border-border bg-background text-center">
              <span className="block font-label text-label-mono text-accent mb-1">Coordinator</span>
              <span className="font-body text-body-sm text-foreground">任务理解与拆解</span>
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="p-3 rounded border border-border bg-background text-center">
              <span className="block font-label text-label-mono text-accent mb-1">Planner</span>
              <span className="font-body text-body-sm text-foreground">步骤规划</span>
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="p-3 rounded border border-border bg-background text-center">
              <span className="block font-label text-label-mono text-accent mb-1">Executor</span>
              <span className="font-body text-body-sm text-foreground">工具调用与执行状态</span>
            </div>
            <span className="text-muted-foreground text-center rotate-90 md:rotate-0" aria-hidden="true">
              →
            </span>
            <div className="p-3 rounded border border-border bg-muted text-center font-body text-body-sm text-foreground">
              结果汇总
            </div>
          </div>
          <p className="font-body text-body-sm text-muted-foreground mt-4">
            展示可解释的步骤与工具状态，不展示模型内部推理过程。
          </p>
        </div>
        <p className="font-body text-body-sm text-muted-foreground">
          方案示意为归纳图，不代表原系统的实际部署架构。
        </p>
      </section>

      {/* 07 评测与迭代 */}
      <section id="sec-07" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          07 评测与迭代
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          构建 1000+ 条业务评测样本，围绕准确率、成本与响应延迟建立持续回归闭环。
        </p>
        <div className="border border-border bg-muted/50 rounded-lg p-6">
          <span className="block font-label text-label-mono text-muted-foreground mb-3">
            迭代闭环流程
          </span>
          <p className="font-body text-body text-foreground font-medium">
            Bad Case 回流 → 人工复核 → 根因定位 → Prompt / Few-shot / 检索优化 → 回归评测
          </p>
        </div>
      </section>

      {/* 08 结果与指标 */}
      <section id="sec-08" className="scroll-mt-[88px]">
        <SectionLabel align="left" className="mb-4">
          08 结果与指标
        </SectionLabel>
        <p className="font-body text-body-lg text-foreground mb-6">
          在业务自助解决率、模型与任务准确率以及能力复用效率上均取得可量化验证。
        </p>

        <div className="w-full space-y-8">
          {XIAOR_METRIC_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-label text-label-mono uppercase text-muted-foreground mb-3">
                {group.title}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th
                        scope="col"
                        className="py-3 pr-4 font-label text-label-mono text-muted-foreground font-medium w-[45%]"
                      >
                        指标
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 font-label text-label-mono text-muted-foreground font-medium w-[30%]"
                      >
                        结果
                      </th>
                      <th
                        scope="col"
                        className="py-3 pl-4 font-label text-label-mono text-muted-foreground font-medium"
                      >
                        说明
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-border">
                        <td className="py-3.5 pr-4 font-body text-body text-foreground">
                          {row.label}
                        </td>
                        <td className="py-3.5 px-4 font-body text-body font-medium text-foreground tabular-nums">
                          {row.result}
                        </td>
                        <td className="py-3.5 pl-4 font-body text-body-sm text-muted-foreground">
                          {row.note ?? ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </CaseStudyLayout>
  );
}
