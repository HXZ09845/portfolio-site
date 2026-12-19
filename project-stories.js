'use strict';

// Plain-spoken, high-clarity PM case modals:
// Zero pretentious jargon ("正交解耦 / Poka-Yoke / HITL / 白盒提采纳").
// Clear human product logic: 1) What problem it solves -> 2) Common pitfall vs. Why I designed it this way -> 3) Deliverables & real 1-page proof.

const projectStories = {
  notv: {
    name:'Studio Work', descriptor:'AIGC 视频创作 Agent · 原 NoTV', context:'0-1 主导 · 与云端 NoStudio 资产打通 · 商业年框投产',
    summary:'面向电商内容团队的桌面端 <strong>0-1 视频创作 Agent</strong>——直接调取云端已建档的商品素材，解决人工写提示词、逐镜找图、单镜翻车整片重抽与手动剪辑割裂的痛点。',
    flow:['自动写脚本','自动拆镜头','自动配商品图','批量生画面','口头提意见改片','自动剪辑成片'],
    judgments:[
      {
        title:'设计 01 · 花算力生成前，先让人确认计划',
        avoid:'输入一句话直接黑盒出整片，AI 理解偏一点整条作废',
        decide:'设计 <mark class="pm-hl">P0 九张产品卡片流程</mark>：先把分镜、卖点和配图列成清单，<strong>人看一眼确认无误再开始跑</strong>，省算力少返工。'
      },
      {
        title:'设计 02 · 大镜头拆小 + 哪段坏了只重跑哪段',
        avoid:'8 秒长镜头硬塞提示词赌运气，一处变形整条重来',
        decide:'改成 <strong>4 秒短镜头 + 生成前检查商品结构</strong>；<mark class="pm-hl">单个镜头不合格只单独重跑那一段</mark>，保留其他已过审画面。'
      },
      {
        title:'设计 03 · 摸清模型能力边界，按复杂度分流方案',
        avoid:'迷信一个视频模型包打天下，遇到短板死改提示词盲目抽卡',
        decide:'横向实测 <code>Seedance 2 / Kling / Wan / H3</code> 能力边界做分流：<mark class="pm-hl">多角度图生 / 实拍动作引导 / 多槽位锁角色 / 实拍与后期切分</mark>，配 7 组回归样本防改坏。'
      }
    ],
    outcome:'支撑苏泊尔、乐扣乐扣等品牌年框交付 · 围绕单镜一次可用率与少返工持续迭代（交付 P0 需求稿、三层 Skill 规则包、盲测集与培训录屏）',
    capability:'0-1 长流程产品设计 · 局部容错体验 · 多模型能力边界分流'
  },
  nostudio: {
    name:'NoStudio', descriptor:'品牌 AI 资产与上下文平台', context:'云端资产底座 · 支撑 Studio Work 调取素材与跨端联调',
    summary:'面向多品牌协作的云端 <strong>AI 资产管理平台</strong>（也是 Studio Work 的底层素材库）——把零散商品资料管清楚，解决换颜色重配规则、传错图白花钱和跨端提交报错难查的问题。',
    flow:['建立品牌与商品','绑定各款式参考图','扣费前检查缺图','注入生成任务','跨端提交与下载','核对账单扣费'],
    judgments:[
      {
        title:'设计 01 · 同款换颜色自动沿用规则，不重复配置',
        avoid:'每次做新任务都重新传图配规则，换个颜色又要重来一遍',
        decide:'梳理出 <mark class="pm-hl">品牌—商品—卖点—Skill—款式图片</mark> 层级：换颜色时<strong>共用卖点和规则自动沿用，只提示替换外观图</strong>。'
      },
      {
        title:'设计 02 · 说明文档与参考图分放，缺图在扣费前拦住',
        avoid:'把带字详情页和白底参考图混传，缺关键角度也放行扣费出废片',
        decide:'入口把“给人看的资料”和“喂 AI 的参考图”分开；<mark class="pm-hl">正/侧/背必填图缺项（如 0/3）直接拦住并提示补图</mark>，不白花算力钱。'
      },
      {
        title:'设计 03 · 拉通四步状态核对，定位前后端报错根因',
        avoid:'前端报“提交失败”就笼统怪模型不稳定，业务和研发来回扯皮',
        decide:'按 <mark class="pm-hl">本地检查 → 提交 → 下载成片 → 账单扣费</mark> 逐段核对，揪出“本地放行但服务端因人物未激活拒单”的校验不一致并推动修复。'
      }
    ],
    outcome:'资产关联与缺图拦截规则上线，生产到计费全链路跑通 · 交付资产关联与补图需求稿、素材规范、联调验收单与复现报告',
    capability:'平台资产复用设计 · 扣费前防错交互 · 跨端流程验收与排障'
  },
  yogurt: {
    name:'茉酸奶', descriptor:'连锁门店巡访决策 Agent', context:'全国门店体系 · 业务翻译、输入输出定义与产品方案 · 沪苏先行',
    summary:'面向全国连锁督导（沪苏率先落地）的 <strong>智能巡店排期与整改 Agent</strong>——把分散模糊的巡店诉求翻译成严密的输入输出与产品规则，让督导省去翻多表算分的工夫，也看懂“为什么先巡这家店”。',
    flow:['业务翻译定输入输出','拆开资格/算分/排期','带扣分依据出月历','请假局部微调门店','同店多任务合一张单','区分打卡与真解决'],
    judgments:[
      {
        title:'设计 01 · 业务翻译定清输入输出：算分归代码，调班归 AI',
        avoid:'全丢给大模型算分（每次算不一样），或做成传统死报表（临时有事改不动）',
        decide:'深入一线做<strong>业务翻译、逐环节定义输入输出</strong>：<mark class="pm-hl">固定算分和缺数“待核”交给代码</mark>（1,339 例 100% 算准）；AI 负责<strong>把口头请假转成排期调整，并用人话解释巡店原因</strong>。'
      },
      {
        title:'设计 02 · 四件事拆开算 + 同店多任务合成一张检查单',
        avoid:'误把“扣分多”当成“乱加巡店次数”；同一家店有两项任务让督导跑两趟',
        decide:'把 <mark class="pm-hl">去不去、先去谁、哪天去、关没关</mark> 四件事拆开；同一家店撞上月巡和差评专项时，<strong>自动合成一张到店检查单，查完一次分别回填结果</strong>。'
      },
      {
        title:'设计 03 · 让老督导敢信敢用 + 遇异议先查数据不乱改权重',
        avoid:'只给冷冰冰的分数引发抵触；有人觉得分偏高就拍脑袋改 70/20/10 权重',
        decide:'日历直接附上<strong>具体哪条食安或差评扣了分</strong>，临时请假 <mark class="pm-hl">只微调 3 家、不动其余 25 家已约行程</mark>；评审有异议时直接查库揪出“自检报告误算扣分”，守住原权重并清零公休冲突。'
      }
    ],
    outcome:'1,339 条门店月度案例离线 100% 算准，沪苏 D01 六家撞公休全部移开 · 交付评分与重排需求稿、SQL 字段对照表、88 店评审包与复跑记录',
    capability:'业务翻译与输入输出定义 · 代码与 AI 边界切分 · B 端用户体验与查库归因'
  },
  nofile: {
    name:'NoFile', descriptor:'macOS 桌面悬浮文件暂存工具', context:'Vibe Coding 独立产品 · 日常高频自用 · GitHub 开源',
    summary:'针对平时高频截图、下载文件后要跨软件拖拽，总得来回翻 Finder 文件夹打断思路的痛点，自己动手做的 <strong>macOS 屏幕边悬浮暂存架</strong>。',
    flow:['自动捕捉新截图/下载','暂存在屏幕边缘','鼠标靠边唤出预览','一把拖进目标窗口','松手自动收起'],
    judgments:[
      {
        title:'设计 01 · 克制做减法，不做第二个复杂文件夹',
        avoid:'塞进多层分类和复杂标签，反而增加整理负担',
        decide:'只解决 <strong>“刚截完图 10 秒内拖进聊天框或文档”</strong> 这一个高频动作，零配置装上就能用。'
      },
      {
        title:'设计 02 · 不抢当前窗口焦点的悬浮交互',
        avoid:'每次拿文件都要切走当前全屏窗口、挡住正在写的东西',
        decide:'做成 <mark class="pm-hl">自动入架 → 靠边滑出 → 拖走即收</mark>，全程不用切屏，不打断手头工作。'
      },
      {
        title:'设计 03 · 不停留在画图，直接用 AI 写出可用软件',
        avoid:'只画静态原型空想交互手感',
        decide:'用 Vibe Coding（Electron / React / TS）独立把桌面软件做出来天天自用，边用边调顺手感并开源。'
      }
    ],
    outcome:'从想法到可用 macOS 软件独立闭环 · 日常稳定自用并开源至 GitHub',
    capability:'高频痛点做减法 · 轻量不打断交互设计 · Vibe Coding 独立交付'
  }
};

function evidenceCard(badge,src,alt,caption){
  const e=escapeHTML;
  return `<figure class="story-evidence-card">
    <div class="story-card-head"><strong>${e(badge)}</strong><a href="${e(src)}" target="_blank" rel="noopener">查看原图 ↗</a></div>
    <a class="story-card-img" href="${e(src)}" target="_blank" rel="noopener" aria-label="${e(alt)}，打开大图"><img src="${e(src)}" alt="${e(alt)}" loading="lazy"></a>
    <figcaption>${e(caption)}</figcaption>
  </figure>`;
}

function renderStoryEvidenceWall(id,project){
  const e=escapeHTML;
  if(id==='notv'){
    const r=project.recordings[0];
    return `<section class="story-proof-section" aria-label="真实界面与生产实操实证">
      <h3>真实证明 01 · 当时带教团队的生产实操录屏与线上工作台</h3>
      <div class="story-grid-2">
        <figure class="story-evidence-card story-video-card">
          <div class="story-card-head"><strong>01 · 生产培训实操录屏（${e(r.duration)} · 可任意拖动进度条）</strong><a href="${e(r.file)}" target="_blank" rel="noopener">单独播放 ↗</a></div>
          <div class="story-video-wrap story-recording"><video controls playsinline preload="metadata" poster="${e(r.poster)}" aria-label="${e(r.title)}"><source src="${e(r.file)}" type="video/mp4">当前浏览器不支持视频播放，请打开单独播放链接。</video></div>
          <div class="story-chapters" aria-label="录屏节点跳转">
            <button type="button" data-story-time="120">▶ 2:00 脚本与素材进计划</button>
            <button type="button" data-story-time="150">▶ 2:30 批量提交与进度</button>
            <button type="button" data-story-time="195">▶ 3:15 检查结果与改片</button>
          </div>
        </figure>
        ${evidenceCard(
          '02 · Studio Work 线上真实工作台（2026.11）',
          'assets/product-updates/studio-work-20261109.png',
          'Studio Work 线上工作台界面',
          '左边用自然语言对话确定商品要求和改片意见，右边按拆好的分镜查看生成进度与成片预览。'
        )}
      </div>
    </section>
    <section class="story-proof-section" aria-label="模型能力边界与解决方案重构实证">
      <h3>真实证明 02 · 摸清各视频模型长短板后，怎么调整产品与生产方案</h3>
      <table class="dossier-table">
        <thead><tr><th class="nowrap-cell">真实品牌场景</th><th>实测踩到的模型短板</th><th>调整后的产品与生产方案</th></tr></thead>
        <tbody>
          <tr><td class="nowrap-cell"><strong>开盖、旋杯与多盒结构</strong><br><small>苏泊尔随享杯 / 保温桶</small></td><td>只喂静态商品图去生“一键弹盖、拧下杯盖当小杯倒水、一桶四盒”时，经常凭空多生零件或水流穿模</td><td><strong>静态与动作分流</strong>：普通展示走 <code>4s</code> 多角度图锁外观；开合与倒水镜头强制绑定<strong>同色实拍动作参考视频</strong>锁住手部和零件状态，配 7 组固定样本回归</td></tr>
          <tr><td class="nowrap-cell"><strong>双人对话与新旧杯同框</strong><br><small>乐扣乐扣星宠杯短剧</small></td><td><code>Seedance 2</code> 拍多镜对话很自然，但两只杯子同框容易串外观；一刀切写“禁所有文字”又会把真 Logo 抹掉</td><td><strong>四槽位固定角色</strong>：锁死 <code>@图片1–4</code> 对应主推杯、无标旧杯和两位主角，扔杯子等负面动作只准绑在旧杯上，并设<strong>“只原位保留真杯标”</strong>规则</td></tr>
          <tr><td class="nowrap-cell"><strong>包装细小文字与保温参数</strong><br><small>美妆 / 奶粉 / 316L 保温</small></td><td>所有视频模型生配料表小字、内胆 316L 钢印都容易糊成乱码，且靠 AI 画面演温控实验有虚假宣传风险</td><td><strong>生成与实拍/后期明确分工</strong>：AI 只拍日常使用与倒置无水滴画面；配料表、钢印特写与 <code>12h≥60°C</code> 参数直接切<strong>实拍照片或后期字卡配音</strong></td></tr>
          <tr><td class="nowrap-cell"><strong>人物长口播加展示商品</strong><br><small>满婷 / 纽迪希亚种草</small></td><td>想靠一段长视频同时让人物嘴型自然、手里的商品还不变形，两边很难同时顾好</td><td><strong>先定配音再分轨拼装</strong>：先把配音和节奏定下来，<strong>数字人口播镜头和 AI 商品特写分开生成</strong>，最后按统一明亮色调自动剪到一起</td></tr>
        </tbody>
      </table>
    </section>`;
  }

  if(id==='nostudio'){
    const cards=[
      ['01 · 商品资料与必填参考图管理','assets/works/nostudio-current-products.webp','NoStudio 商品资产管理页','按品牌、商品、人物、场景分类管素材，把给人看的说明文档和喂 AI 的正/侧/背参考图分开。'],
      ['02 · 单次生成任务装配页','assets/works/nostudio-current-creation.webp','NoStudio 多模态创作装配页','在一个页面里看清本次引用的商品图、提示词和模型参数，缺必填图时在提交扣费前直接拦住。'],
      ['03 · 批量生成结果与返修定位','assets/works/nostudio-current-records.webp','NoStudio 生成记录页','集中回看图片和视频生成状态，哪一段不合格就直接挑出来单独改，不用翻聊天记录找文件。'],
      ['04 · 团队共享 Skill 规则库','assets/works/nostudio-current-skills.webp','NoStudio SkillHub 界面','把验证好使的品类规则和商品 Skill 存成共享库，标清版本和关联商品，方便同事直接复用。']
    ];
    return `<section class="story-proof-section" aria-label="NoStudio 四大核心界面全览">
      <h3>真实证明 01 · 四大真实系统界面一页全览（2026.10 实践版本，点击可看原图）</h3>
      <div class="story-grid-2 nostudio-grid">
        ${cards.map(([b,src,alt,cap])=>evidenceCard(b,src,alt,cap)).join('')}
      </div>
    </section>
    <section class="story-proof-section" aria-label="槽位规则与跨端联调对账">
      <h3>真实证明 02 · 缺图拦截与前后端联调验收记录</h3>
      <table class="dossier-table">
        <thead><tr><th class="nowrap-cell">测试场景</th><th class="nowrap-cell">提交前检查</th><th>实际表现与查出的原因</th><th>落地的产品与放行要求</th></tr></thead>
        <tbody>
          <tr><td class="nowrap-cell">牙膏商品切换新款式</td><td class="nowrap-cell">必填参考图 <code>0/3</code></td><td>虽然传了 7 份详情说明文件，但没绑新款式的外观参考图 → 扣费前直接拦住</td><td>说明资料不拿去生成；换款式时保留共性卖点，强制重检外观图</td></tr>
          <tr><td class="nowrap-cell">普通商品视频生成</td><td class="nowrap-cell">检查通过</td><td>正常提交生成，视频成功下载到本地</td><td>核对账单扣费金额与任务记录完全一致（验收获准放行）</td></tr>
          <tr><td class="nowrap-cell">带人物与动作参考任务</td><td class="nowrap-cell">本地检查通过</td><td><strong>服务端提交被拒</strong>（查出人物资产未到已激活状态，前后端校验口径没对齐）</td><td>整理最小复现步骤交给研发对齐前后端校验，作为后续发版必测项</td></tr>
        </tbody>
      </table>
    </section>`;
  }

  if(id==='yogurt'){
    return `<section class="story-proof-section" aria-label="茉酸奶三项脱敏原件与复跑对账一页全览">
      <h3>真实证明 · 请假重排输出、飞书字段规则原稿、月历界面与查库复跑记录（一页全览）</h3>
      <div class="story-grid-2 yogurt-top-grid">
        ${evidenceCard(
          '01 · 11 月 3 日临时请假重排实测图（已脱敏）',
          'assets/works/yogurt-leave-reschedule.webp',
          '11月3日临时请假局部重排实测输出',
          '督导 11 月 3 日临时请假时，只把当天受影响的 3 家店挪到后续空档（橙色标出），其余 25 家已排好的行程原封不动。'
        )}
        ${evidenceCard(
          '02 · 飞书《A1 基础应巡名单》字段与“待核”规则原稿',
          'assets/works/yogurt-spec-a1.webp',
          '飞书 A1 基础应巡名单 SQL 字段映射与待核规则原稿',
          '写清每一步查哪几个数据库字段（storeCode / receivable_amount）；遇到两套状态对不上时标“待核”让人确认，不让 AI 瞎猜。'
        )}
      </div>
      <div class="story-grid-yogurt-bottom">
        ${evidenceCard(
          '03 · 智能督导月度巡店日历界面（已脱敏）',
          'assets/works/yogurt-calendar-demo.webp',
          '茉酸奶智能督导月度巡店日历界面',
          '把算出来的风险高低、先去哪家和到店要查的事项落到月历上，督导点开就能看依据（人名与店名已脱敏）。'
        )}
        <div class="story-table-panel">
          <div class="story-card-head"><strong>04 · 沪苏督导评审异议查库与复跑记录（D01 / D02）</strong><span>未盲改 70/20/10 权重</span></div>
          <table class="dossier-table">
            <thead><tr><th class="nowrap-cell">核验环节</th><th>一线反馈的问题与查库发现</th><th>修完数据口径后的实际结果</th></tr></thead>
            <tbody>
              <tr><td class="nowrap-cell">全国历史样本验算</td><td>拿 1,339 条门店月度记录跑 33 套参数方案（覆盖巡检、差评、业绩）</td><td>用固定代码复算 <strong>100% 结果一致</strong>，整理出 88 家门店样例给业务方核对</td></tr>
              <tr><td class="nowrap-cell">沪苏 <code>D01</code>（27 家）</td><td>督导觉得 6 家分偏高 → 查库发现把 4 份“督导日常自检”误算成了食安差评扣分；另有 6 家排到了公休日</td><td>剔除误混入的自检记录并补上公休表后，<strong>6 家撞公休全部移开</strong>，同天跨远区从 <code>4 组降到 2 组</code></td></tr>
              <tr><td class="nowrap-cell">沪苏 <code>D02</code>（23 家）</td><td>9 家扣分来源存疑（查出 8 份自检混入）；虹口和青浦排在同一天跑不过来</td><td>把虹口/青浦拆到不同天；对比 65/25/10 等多组权重排序一致，证明问题在脏数据不在权重</td></tr>
              <tr><td class="nowrap-cell"><code>S8</code> 整改跟进闭环</td><td>以前督导打完到店卡，单子就算完了，问题其实没改掉</td><td>对接慧运营回传，把<strong>「人已到店」「检查做完」「隐患真改完」</strong>分成三个状态单独记</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>`;
  }

  if(id==='nofile'){
    return `<section class="story-proof-section" aria-label="NoFile 实机演示">
      <h3>真实证明 · 45 秒实机操作录屏</h3>
      <figure class="story-evidence-card story-video-card story-nofile-video">
        <div class="story-card-head"><strong>NoFile 实机演示片 · 0:45（可任意拖动进度条）</strong><a href="assets/works/nofile-product-film.mp4" target="_blank" rel="noopener">单独播放 ↗</a></div>
        <div class="story-video-wrap story-recording"><video controls playsinline preload="metadata" poster="assets/works/nofile-film-poster.jpg" aria-label="NoFile 产品演示片"><source src="assets/works/nofile-product-film.mp4" type="video/mp4">当前浏览器不支持视频播放，请打开单独播放链接。</video></div>
      </figure>
    </section>`;
  }
  return '';
}

function renderProjectStory(id){
  const e=escapeHTML,s=projectStories[id],p=projects[id];
  const officialMap={notv:['产品介绍','https://studio.nodesk.art/studio-work'],nostudio:['产品官网','https://studio.nodesk.art/']};
  const official=officialMap[id]?`<a class="story-official-btn" href="${officialMap[id][1]}" target="_blank" rel="noopener noreferrer">${officialMap[id][0]} ↗</a>`:'';
  const repoLink=p.url?`<a class="story-official-btn" href="${e(p.url)}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>`:'';
  const flowHtml=s.flow.map((step,idx)=>`<span class="flow-chip"><em>${idx+1}</em>${e(step)}</span>`).join('<i class="flow-sep" aria-hidden="true">→</i>');
  const cardsHtml=s.judgments.map(j=>`<article class="pm-judgment-card">
    <h4>${e(j.title)}</h4>
    <p class="j-avoid"><span>常见坑</span>${e(j.avoid)}</p>
    <p class="j-decide"><span>我的设计</span>${j.decide}</p>
  </article>`).join('');

  return `<article class="project-story">
    <header class="story-heading">
      <div><p>${e(s.context)}</p><h2 id="dialog-title">${e(s.name)}<small>（${e(s.descriptor)}）</small></h2></div>
      <div class="story-header-actions">${official||repoLink}</div>
    </header>

    <section class="pm-brief-box" aria-label="项目定位与链路">
      <p class="pm-brief-lead">${s.summary}</p>
      <div class="pm-flow-bar" aria-label="产品完整链路">${flowHtml}</div>
    </section>

    <section class="pm-judgment-section" aria-label="核心产品设计与取舍">
      <div class="pm-sec-head">
        <h3>三个关键产品设计（为什么这么做）</h3>
        <span>对比容易踩的坑，讲清实际落地的产品逻辑</span>
      </div>
      <div class="pm-judgment-grid">${cardsHtml}</div>
      <div class="pm-takeaway-strip">
        <div><span class="takeaway-tag takeaway-ink">实际产出</span><p>${e(s.outcome)}</p></div>
        <div><span class="takeaway-tag takeaway-accent">核心能力</span><p><strong>${e(s.capability)}</strong></p></div>
      </div>
    </section>

    ${renderStoryEvidenceWall(id,p)}
  </article>`;
}

document.addEventListener('click',event=>{
  const chapter=event.target.closest('[data-story-time]');
  if(chapter){
    const video=chapter.closest('.project-story').querySelector('.story-recording video');
    if(!video)return;
    const targetTime=Number(chapter.dataset.storyTime);
    const applySeek=()=>{video.currentTime=targetTime;video.play().catch(()=>{});};
    if(video.readyState>=1)applySeek();
    else{video.addEventListener('loadedmetadata',applySeek,{once:true});video.load();}
    video.scrollIntoView({block:'nearest'});
  }
});
