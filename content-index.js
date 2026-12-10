'use strict';

// Public summaries, maintained separately from rendering. Evidence stays in case-studies.js.
// Dates below are editorial dates, not claims of product release or client acceptance.
const projectBriefs = {
  nostudio: {
    problem: '作为 Studio Work（原 NoTV）的底层资产与能力底座，面向品牌内容团队整合品牌资产、创作、审核与复用，解决资料分散、素材混用与重复沟通。',
    role: '梳理「商品—卖点—Skill—素材」关联规则，制定覆盖预检、生成、下载与费用回读的端到端验收标准，协同研发联调。',
    result: '交付商品素材规范与联调验收报告，推动基础视频任务全链路跑通，将人物授权与动作参考异常沉淀为可复测基线。',
    flow: [
      ['INPUT / 输入', '商品资料、参考素材、创作需求与生产反馈'],
      ['PROCESS / 处理', '关联商品与素材 → 网页创作 → 回看任务、质检与反馈'],
      ['OUTPUT / 输出', '可检索的商品资产、生成记录与内容结果']
    ],
    detailLabel: '展开协作分工与产品关系',
    evidenceLabel: '查看需求讨论与工作记录'
  },
  notv: {
    problem: '面向内部电商内容团队，解决抽卡试错高、商品易失真以及跨工具反复写 Prompt 和上传素材的低效问题。',
    role: '主导从 0 到 1 流程定义与一线迭代、SKU Skill / Meta Skill、测试与培训；跑通全程免手写 Prompt 的自然语言批量生产与定点返修闭环。',
    result: '支撑苏泊尔等品牌年框视频稳定交付。规则前置拦截高频商品失真，配合按镜头定点返修避免整片重做。',
    flow: [
      ['INPUT / 输入', '脚本、商品事实、参考素材与 SKU Skill'],
      ['PROCESS / 处理', '编排 Prompt 与素材 → 审核计划 → CLI / MCP 并发提交 → 质检修改'],
      ['OUTPUT / 输出', '可审核的视频素材、修改记录与可复用生产规则']
    ],
    detailLabel: '职责边界与成效口径',
    evidenceLabel: '查看 Skill 示例与工作记录'
  },
  yogurt: {
  "problem": "督导需要从分散数据中判断哪些店要巡、先巡哪家、到店查什么，再跟踪整改。项目把这些判断拆成可复算的风险规则、任务触发条件和执行方案，减少依赖个人经验及重复协调。",
  "role": "对接业务方梳理巡店与整改口径，设计六维门店健康评分算法、异常排期规则与离线评测集；定义逐环节输入输出、接口复用与新增工具需求、Skill 调用条件和人工确认点，与算法工程团队对齐实现与验收。底层工具与工程开发由研发实现。",
  "result": "完成巡检、差评、业绩三类核心规则的离线批量验证，基准样本 100% 复算一致；面向全国门店体系设计、交付沪苏首批区域风险评审与排期整改闭环方案。",
  "flow": [
    [
      "INPUT / 输入",
      "经营、巡检、客诉、门店状态、督导归属与日程"
    ],
    [
      "PROCESS / 处理",
      "确认应巡名单 → 风险排序 → 排期与任务编排 → 整改复核"
    ],
    [
      "OUTPUT / 输出",
      "巡店日历、风险证据与检查任务单、整改与复核要求"
    ]
  ],
  "detailLabel": "名单与优先级、异常规则、分工及效果口径",
  "evidenceLabel": "查看业务流程、关键判断与交付依据"
}
};

// Add a record here and its body in projects (app.js); the index and search update together.
const notebookEntries = [
  {id:'note-quality', category:'生产方法', title:'为什么先验证一条，再批量生成？', description:'把素材、规则、模型与平台问题分开定位，再决定修改和重跑范围。', tags:['AIGC','质量验证'], related:'notv'},
  {id:'note-business', category:'业务翻译', title:'把“应该先巡哪家店”变成可执行的规则', description:'分清任务名单、优先级与排期约束，让业务和研发讨论同一个问题。', tags:['Agent','规则设计'], related:'yogurt'},
  {id:'model-boundaries', category:'模型评估', title:'判断模型能力边界，而不只比较画面好不好看', description:'从商品保真、文字、动作与一致性出发，选择生成、实拍或后期方案。', tags:['AIGC','模型选型'], related:'notv'},
  {id:'note-training', category:'团队协作', title:'从自己会用，到让团队也能用起来', description:'把操作、检查点与常见问题留成可以回看的录屏和方法。', tags:['培训','方法复用'], related:'notv'},
  {id:'note-rule-vs-agent', category:'Agent 选型', title:'为什么不只做传统规则系统？确定性规则基线与 Agent 分工', description:'确定性评分与排序交给规则基线，Agent 负责自然语言例外解析与风险解释。', tags:['Agent','规则基线','产品选型'], related:'yogurt'},
  {id:'note-rework-to-rule', category:'产品迭代', title:'把一次单品返工，沉淀成团队可复用的 B 端产品规则', description:'以苏泊尔保温桶返工为例，拆解从发现失真、前置校验到局部重跑的迭代闭环。', tags:['B端产品','SKU Skill','迭代'], related:'notv'}
];
