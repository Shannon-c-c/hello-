export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface OutcomeHighlight {
  value: string;
  label: string;
  note: string;
  source: string;
  to: string;
}

export interface TobPractice {
  title: string;
  meta: string;
  summary: string;
}

export interface CapabilityItem {
  title: string;
  evidence: string;
  to: string;
}

export interface TimelineItem {
  period: string;
  companyAndRole: string;
  description: string;
}

export interface MetricRow {
  label: string;
  result: string;
  note?: string;
}

export interface MetricGroup {
  title: string;
  rows: MetricRow[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: '首页', href: '/#hero' },
  { id: 'projects', label: '项目案例', href: '/#projects' },
  { id: 'capabilities', label: '能力方法', href: '/#capabilities' },
  { id: 'about', label: '关于我', href: '/#about' },
  { id: 'contact', label: '联系', href: '/#contact' },
];

export const PROFILE = {
  nameZh: '程川',
  nameEn: 'Shannon',
  displayTitle: 'Shannon / 程川',
  eyebrow: 'ENTERPRISE AI PRODUCT MANAGER · 企业级AI产品',
  headline: '把 AI 能力做成可落地的企业产品',
  intro:
    '你好，我是程川 Shannon。5年 ToB 产品经验，含2年 AI 产品落地经验。专注企业级 AI 产品规划与落地，围绕知识问答、工具调用与复杂任务执行，推动产品从需求识别、方案设计到评测迭代。',
  tags: [
    { label: 'LLM', mono: true },
    { label: 'RAG', mono: true },
    { label: 'Agent', mono: true },
    { label: 'MCP', mono: true },
    { label: '产品规划', mono: false },
    { label: '数据评测', mono: false },
  ],
  aboutIntro:
    '我的经历从企业流程类 ToB 产品开始，逐步转向企业级 AI 产品。近两年重点关注大模型能力如何进入真实业务，从知识资产梳理、检索与问答效果，到工具调用、任务执行与评测迭代。',
  education: '湖北工业大学 · 艺术设计 · 2016.09 — 2020.07',
  certification: 'PMP 项目管理专业人士认证',
  contactLead: '欢迎交流企业 AI 产品与业务落地',
  email: 'chengchuan.2025@gmail.com',
  phoneWechat: '18210395049',
  githubHandle: 'Shannon-cc',
  githubUrl: 'https://github.com/Shannon-cc',
  copyright: '© 2026 程川 Shannon',
};

export const REPRESENTATIVE_OUTCOMES: OutcomeHighlight[] = [
  {
    value: '81% → 89%',
    label: '问答准确率',
    note: '检索与回答效果优化',
    source: '企业智能员工小R',
    to: '/projects/xiaor',
  },
  {
    value: '63% → 77%',
    label: '问题自助解决率',
    note: '业务场景落地与迭代',
    source: '企业智能员工小R',
    to: '/projects/xiaor',
  },
  {
    value: '14天 → 3天',
    label: '新能力上线周期',
    note: 'MCP 工具复用',
    source: '企业智能员工小R',
    to: '/projects/xiaor',
  },
];

export const MORE_TOB_PRACTICES: TobPractice[] = [
  {
    title: '隆道-Saas采供平台',
    meta: '2023.02 — 2023.10 · 产品经理',
    summary:
      '①主导样本管理模块，实现供应商物料质量全程追溯，服务 100+ 采购商；②参与商业化增值服务，落地历史价格参考、会员服务升级，相关产品实现累计购买近千次、近百万商业化盈利；③平台数据可视化升级为数据驾驶舱，相关人力投入降低 25%。',
  },
  {
    title: '掌上先机-海豚办公CRM',
    meta: '2021.08 — 2022.12 · 产品经理',
    summary:
      '①参与面向 4000+ 销售人员的 CRM 系统 0-1 建设，负责核心销售端模块及后台通用功能；②构建可配置可延展的系统，迭代周期由 1 个月缩短至 2 周，完成 15+ 期迭代；③参与优化销售过程规则，升级客户推荐和公海分配规则，提升线索和客户触达率，线索转化率提升近 20%。',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: '产品规划与需求判断',
    evidence: '小R用户调研（100+ 销售与顾问、100+ 教师及教学管理者），梳理 6 类高频问答与 2 类工具场景。',
    to: '/projects/xiaor',
  },
  {
    title: 'RAG 与知识产品化',
    evidence: '300+ 份多源资料、7 类知识内容；分块、元数据、标签、权限与版本更新；混合检索与重排序。',
    to: '/projects/xiaor',
  },
  {
    title: 'Agent 与工具集成',
    evidence: '定义 12 类意图，设计 Coordinator—Planner—Executor 协作，通过 MCP 封装可复用业务工具。',
    to: '/projects/xiaor',
  },
  {
    title: '评测与持续迭代',
    evidence: '1000+ 条业务评测样本；Bad Case 回流、人工复核与回归评测闭环。',
    to: '/projects/xiaor',
  },
  {
    title: 'ToB 协作与系统交付',
    evidence: 'Rise 多角色教学业务闭环；采购平台与销售 CRM 的跨团队交付经验。',
    to: '/projects/rise',
  },
];

export const METHOD_STEPS = [
  { step: '01', label: '明确场景' },
  { step: '02', label: '定义目标' },
  { step: '03', label: '设计方案' },
  { step: '04', label: '建立评测' },
  { step: '05', label: '迭代复用' },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2023.10 — 2026.02',
    companyAndRole: '北京瑞思教育 · AI产品经理',
    description: '负责企业智能员工小R与 Rise备课系统的产品规划、AI 能力落地与评测迭代。',
  },
  {
    period: '2023.02 — 2023.10',
    companyAndRole: '北京隆道网络科技有限公司 · 产品经理',
    description: '主导样本管理模块建设，参与商业化增值服务与数据驾驶舱落地。',
  },
  {
    period: '2021.08 — 2022.12',
    companyAndRole: '北京掌上先机网络科技有限公司 · 产品经理',
    description: '参与销售 CRM 体系建设，负责核心销售模块与后台通用配置迭代。',
  },
];

export const CASE_STUDY_TOC = [
  { id: 'sec-01', label: '01 项目摘要' },
  { id: 'sec-02', label: '02 背景与用户' },
  { id: 'sec-03', label: '03 目标与约束' },
  { id: 'sec-04', label: '04 我的职责' },
  { id: 'sec-05', label: '05 关键产品决策' },
  { id: 'sec-06', label: '06 方案与流程' },
  { id: 'sec-07', label: '07 评测与迭代' },
  { id: 'sec-08', label: '08 结果与指标' },
];

export const XIAOR_METRIC_GROUPS: MetricGroup[] = [
  {
    title: '业务价值',
    rows: [
      { label: '问题自助解决率', result: '63% → 77%' },
      { label: '售前及数据相关事务处理耗时节省率', result: '55% → 84%' },
      { label: '单节备课平均耗时', result: '60分钟 → 25分钟', note: '较原系统' },
    ],
  },
  {
    title: '模型与任务效果',
    rows: [
      { label: '意图识别准确率', result: '74% → 92%' },
      { label: 'Top5 召回率', result: '72% → 93%' },
      { label: '召回准确率', result: '78% → 91%' },
      { label: '问答准确率', result: '81% → 89%' },
      { label: '任务拆解合理性', result: '91%' },
      { label: '工具调用准确率', result: '94%' },
      { label: '复杂任务执行成功率', result: '82%' },
      { label: 'Bad Case 回归通过率', result: '69%' },
    ],
  },
  {
    title: '能力复用与响应',
    rows: [
      { label: '新能力上线周期', result: '14天 → 3天' },
      { label: '常规问答响应', result: '2秒以内' },
      { label: '工具执行响应', result: '6秒以内' },
    ],
  },
];

export const RISE_METRIC_GROUPS: MetricGroup[] = [
  {
    title: '核心业务成果',
    rows: [
      { label: '备课效率提升', result: '53%' },
      { label: '每周评估课堂平均', result: '9堂 → 58堂' },
      { label: '教学管理整体效率提升', result: '83%' },
      { label: '巡课人力成本节省', result: '50%' },
    ],
  },
  {
    title: '扩展应用成果',
    rows: [
      { label: 'AI 与人工评分一致度提升', result: '46%' },
      { label: 'AI 测评功能新用户渗透率', result: '91%' },
      { label: '体验课预约率提升', result: '74%' },
    ],
  },
];
