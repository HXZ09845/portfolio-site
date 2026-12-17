'use strict';

// Short visual readings; the source material remains available in the project archive.
const projectStories = {
  notv: {
    name:'Studio Work', descriptor:'视频创作 Agent · 原 NoTV', context:'NoDesk AI · 端云协同创作端',
    thesis:'连接云端资产，免手写 Prompt 批量出片与定点返修。',
    problem:'打通「查物料 → 挂 SKU Skill → 审 Plan → 并发出片 → 自然语言返修」，支撑水具、美妆等品类多场景/多类型（品宣、短剧、种草、口播）批量生产。',
    role:'主导从 0 到 1 流程与 P0 需求定义、SKU / Meta Skill 规则搭建、一线生产迭代及杯壶/服饰录屏培训。',
    value:'支撑苏泊尔等品牌年框稳定交付',
    valueNote:'全程无需手写 Prompt 或反复上传粘贴；高频商品失真前置拦截，单镜头可定点返修。',
    evidenceLink:['retake','看苏泊尔镜头返工与验收'],
    handoff:{
      engineering:'交付 P0 九张产品卡片需求稿、SKU Skill / Meta Skill、任务状态与验收要求。',
      excerpts:[
        ['P0 需求稿摘要','Plan 卡展示每段要用的素材和卖点。用户确认后，执行看板把计划拆成可提交、可追踪、可重跑的生成任务。'],
        ['验收用例摘要','当一个提交单元生成失败，只重跑该单元，保留其他单元的结果。首轮检查区分可直接用、裁剪后可用和需要重生的片段。']
      ],
      operations:'交付杯子与服饰两类上手录屏及操作指引，讲清从素材准备、任务提交到结果回看的操作。将生产中的问题整理成版本反馈。',
      prototype:'体验分镜确认、首条审核与局部返修。'
    },
    steps:[['输入','脚本、商品资料、参考素材'],['过程','Skill 编排 → 审核计划 → CLI / MCP 并发生成'],['输出','视频素材与修改记录；自然语言返修后复用规则']],
    focus:'把商品约束和素材引用写进 Skill，让每次修改有明确的落点。'
  },
  nostudio: {
    name:'NoStudio', descriptor:'云端平台 · 品牌资产与协作底座', context:'NoDesk AI · 端云协同云端底座',
    thesis:'沉淀商品、场景与 Skill 资产，实现“一次生产、持续复用”。',
    problem:'企业级云端 AI 设计工作空间，也是 Studio Work 的底层资产底座；集中管理品牌商品资料、参考素材、Skill 与生成记录，解决跨商品混用与重复沟通。',
    role:'梳理「商品—卖点—Skill—素材」资产规则（区分说明资料与生成参考），制定覆盖预检、提交、下载与费用回读的端到端验收标准并协同研发联调。',
    value:'资产规则落地与全链路联调验收',
    valueNote:'基础视频任务全链路跑通；人物授权与动作参考两类异常沉淀为研发可复测基线。',
    evidenceLink:['generation-check','看生成失败的联调对照'],
    handoff:{
      engineering:'交付商品素材使用规则、CLI × Meta Skill 联调报告及阻塞与修复验收单。',
      excerpts:[
        ['素材规则摘要','商品结构图用来理解商品、判断失真。生成时按脚本和卖点引用已审核的商品图或动作视频，并核对款式。'],
        ['联调验收用例摘要','提交带动作参考的视频任务。分别核对预检、实际生成、成片下载和费用回读。基础无人物路径已验证通过，人物授权与参考视频路由当时仍有阻塞。']
      ],
      operations:'整理素材使用指引，说明哪些资料用于理解商品、哪些能作为生成参考。把实际遇到的生成异常反馈给研发，配合复测。',
      prototype:'体验按款式绑定商品素材，再选择本次任务引用。'
    },
    steps:[['输入','商品资料、参考素材与创作需求'],['过程','关联素材 → 发起创作 → 回读结果与复测'],['输出','内容资产、生成记录与可复用规则']],
    focus:'商品资料不等于生成参考。先分清素材用途，再规定如何被任务引用。'
  },
  yogurt: {
    name:'茉酸奶', descriptor:'智能督导 Agent', context:'企业 AI 应用 · 面向全国门店体系 / 沪苏率先落地',
    thesis:'该巡哪家、先巡哪家、到店查什么、整改怎么跟？',
    problem:'连锁门店的经营、巡检与客诉数据分散，督导依赖人工逐店查表核算风险、安排排期并跟踪整改。',
    role:'对接业务方梳理巡店与整改口径，通过 SQL 取数核对数据源，设计六维门店健康评分算法、异常排期规则与离线评测集，明确确定性计算与 Skill 编排边界并协同产研对齐接口需求。',
    value:'自动化批量评估验证 · 面向全国体系、沪苏率先落地',
    valueNote:'巡检、差评、业绩三类核心规则离线试算基准 100% 复算一致；交付沪苏首批区域风险评审与整改闭环方案。',
    deliverables:'多维健康评分规则 · 沪苏首批门店评审与排期方案 · 离线评测与接口需求',
    evidenceLink:['store-review','看单店评审样例'],
    steps:[['应巡名单','根据经营、巡检和客诉判断哪些店需要巡访。'],['风险排序','按风险证据确定先巡哪家、到店查什么。'],['日程安排','结合督导可用时间排期，保留变更与整改复核入口。']],
    focus:'需要巡店的名单，与巡店的优先级，是两套判断。风险扣分不直接等于新增任务。'
  },
  nofile: {
    name:'NoFile', descriptor:'macOS 桌面文件暂存工具', context:'个人探索 · Vibe Coding · GitHub 开源',
    thesis:'当下要用的文件，就放在手边。',
    problem:'高频截图、下载和跨应用传素材时总要反复翻文件夹，频繁打断工作流。',
    role:'从真实痛点出发，用 AI 辅助独立完成需求定义、交互设计与前端实现（Electron / React / TypeScript），已稳定自用并开源至 GitHub。',
    value:'桌面悬浮暂存、随拖随取，缩短临时文件流转路径',
    deliverables:'macOS 桌面端应用 · 45 秒产品演示片 · GitHub 开源仓库',
    steps:[['输入','截图、下载与剪贴板图片自动进入暂存栏'],['过程','屏幕边缘悬浮预览、快速筛选与自定义入口'],['输出','直接拖入目标应用继续工作']],
    focus:'临时文件需要的是更短的流转路径，而不是又多一个文件夹。'
  }
};

function storyFigure(src,alt,caption){
  const e=escapeHTML;
  return `<figure class="story-figure"><a href="${e(src)}" target="_blank" rel="noopener" aria-label="${e(alt)}，打开大图"><img src="${e(src)}" alt="${e(alt)}"></a><figcaption>${e(caption)} <a href="${e(src)}" target="_blank" rel="noopener">查看大图 ↗</a></figcaption></figure>`;
}

function storyMedia(id,project){
  const e=escapeHTML;
  if(id==='notv'){
    const r=project.recordings[0];
    return `<figure class="story-recording"><video controls playsinline preload="metadata" poster="${e(r.poster)}" aria-label="${e(r.title)}"><source src="${e(r.file)}" type="video/mp4">当前浏览器不支持视频播放，请打开下方录屏链接。</video><figcaption><span><strong>实操录屏 · ${e(r.duration)}</strong>：演示从商品素材与脚本进入 Plan，到批量提交和回看成片的完整过程</span><a href="${e(r.file)}" target="_blank" rel="noopener">单独播放 ↗</a></figcaption></figure>`;
  }
  if(id==='nostudio'){
    const labels=['商品资产','创作','生成记录','Skill'];
    const notes=['商品资料、素材数量与项目关联，集中在同一个商品入口。','把 Prompt、素材引用与模型参数放在一次任务中。','回看生成结果与状态，再判断哪些内容需要返修。','按适用范围查找规则，核对版本与关联商品。'];
    return `<section class="story-explorer" aria-label="NoStudio 界面浏览"><div class="story-screen-switch" aria-label="选择产品界面">${labels.map((label,i)=>`<button type="button" data-story-screen="${i}" aria-pressed="${i===0}" aria-controls="story-screen-${i}">${label}</button>`).join('')}</div>${project.productGuide.evidence.map((item,i)=>`<div id="story-screen-${i}" class="story-screen" ${i?'hidden':''}>${storyFigure(item.src,item.alt,'实践版本 · 2026.10.27')}<p class="story-image-note">${e(notes[i])}</p></div>`).join('')}</section>`;
  }
  if(id==='yogurt')return storyFigure('assets/works/yogurt-calendar-demo.webp','茉酸奶巡店日历，人员与门店名称已遮挡','这是什么：智能督导巡店日历界面预览（人员与门店已脱敏），用来承接风险排序后的月度排期与到店任务。');
  if(id==='nofile')return `<figure class="story-recording"><video controls playsinline preload="metadata" poster="assets/works/nofile-film-poster.jpg" aria-label="NoFile 产品演示片"><source src="assets/works/nofile-product-film.mp4" type="video/mp4">当前浏览器不支持视频播放，请打开下方视频链接。</video><figcaption><span><strong>NoFile 产品演示片</strong> · 0:45 · 1080p</span><a href="assets/works/nofile-product-film.mp4" target="_blank" rel="noopener">单独播放 ↗</a></figcaption><p class="story-source">Electron / React / TypeScript 实机界面与核心交互演示 · 公开演示数据</p></figure>`;
  return storyFigure(project.image,project.alt,'产品概念图 · 实现说明见项目档案');
}

function renderStoryEvidence(id){
  if(id==='notv'){
    return `<section class="story-evidence" aria-label="分镜审核与批量生成">
      <h3>为什么先审分镜，再批量生成？</h3>
      <p>一次素材引用错误会影响整批镜头。我在早期流程里把脚本、商品约束和参考素材放进 Plan，提交前先核对关键镜头。</p>
      <div class="story-chapters" aria-label="跳转到录屏片段">
        <button type="button" data-story-time="120">2:00 · 查看脚本与素材如何进入 Plan</button>
        <button type="button" data-story-time="150">2:30 · 提交任务并轮询</button>
        <button type="button" data-story-time="195">3:15 · 查看生成结果</button>
      </div>
      <p class="story-source">录屏演示素材编排、提交与结果回看。P0 需求稿另外定义了首条验证与局部返修，底层功能由研发实现。</p>
    </section>`;
  }
  if(id==='nostudio'){
    return `<section class="story-evidence" aria-label="素材规则与验收">
      <h3>换了 SKU，哪些素材要重新绑定？</h3>
      <p>上方的商品资产界面里，牙膏商品卡显示已有 7 份素材。复盘该商品详情时，正面、侧面、背面三个必填素材槽位仍显示 0/3。文件上传后，还要按款式和用途建立绑定。</p>
      <dl class="story-asset-rules">
        <div><dt>商品外观</dt><dd>换 SKU 后重新绑定包装、颜色和结构参考，按新商品核对。</dd></div>
        <div><dt>场景与动作</dt><dd>通用环境图按任务复用。商品特写和使用动作引用新款对应的参考素材。</dd></div>
        <div><dt>验收示例</dt><dd>检查目标 SKU、素材用途和必填槽位。核对换款后的任务是否仍引用旧款素材。</dd></div>
      </dl>
    </section>
    <section class="story-evidence" id="generation-check" aria-label="联调案例">
      <h3>预检通过，为什么提交后还是失败？</h3>
      <div class="story-rework-comparison" aria-label="两条生成路径的联调结果">
        <div><span>基础任务</span><strong>通过</strong><p>生成成功，可下载视频并查到费用。</p></div>
        <div><span>带动作参考的任务</span><strong>提交被拒</strong><p>通过预检，实际提交时被拒，未产出视频。</p></div>
      </div>
      <dl class="story-asset-rules">
        <div><dt>交给研发</dt><dd>分别记录人物素材授权和动作参考两类异常，附上触发条件和复现步骤。</dd></div>
        <div><dt>验收条件</dt><dd>带参考的任务需生成成功、能下载正确的视频、能查到对应的费用记录。</dd></div>
      </dl>
    </section>`;
  }
  if(id==='yogurt'){
    return `<section class="story-evidence" id="store-review" aria-label="单店评审样例">
      <h3>为什么这家店排在前面？</h3>
      <p>从离线评审记录整理的单店样例，门店名和原始经营数值已脱敏。</p>
      <dl class="story-asset-rules">
        <div><dt>风险证据</dt><dd>巡检分略降，未触发扣分。低星评价高于同组，业绩也触发了候选风险规则。</dd></div>
        <div><dt>巡店建议</dt><dd>在同组且数据维度相同的门店里优先关注这家店。排序依据是低星评价和业绩表现。</dd></div>
        <div><dt>督导核对</dt><dd>确认数据是否准确、扣分轻重是否合理，以及是否有会改变优先级的业务例外。</dd></div>
      </dl>
      <p class="story-source">样例展示离线规则的排序理由和评审项。督导采纳情况与实际巡店成效待验证。</p>
    </section>
    <section class="story-evidence" aria-label="规则基线与 Agent 分工设计">
      <h3>为什么不只做传统规则系统？规则基线与 Agent 分工</h3>
      <p>确定性的风险评分、时段冲突检测与排序重排交由传统规则引擎做基线，不强行用大模型硬算；Agent 的增益在于把督导自然语言请假/例外说明转为结构化约束、调用同一套规则重排，并输出可核对的改动解释。以下用同一批任务对照三种做法：</p>
      <dl class="story-asset-rules">
        <div><dt>人工排期</dt><dd>督导手动找出受影响的任务，按原有优先级调整日程。</dd></div>
        <div><dt>规则重排</dt><dd>排除请假时段，用同一套优先级和可用时段约束重新安排。</dd></div>
        <div><dt>Agent 辅助</dt><dd>把自然语言请假说明转成排期约束，调用同一套规则重排，解释改动，交给督导确认。</dd></div>
      </dl>
      <dl class="story-asset-rules">
        <div><dt>定量指标</dt><dd>比较调整耗时、高风险门店漏排数和人工改动次数。</dd></div>
        <div><dt>定性反馈</dt><dd>请督导指出哪些调整可以采纳、原因是否说得清楚，以及哪些例外仍需人工处理。</dd></div>
      </dl>
      <p class="story-source">本节为评测设计。已完成的验证是风险规则离线试算与基准复算。</p>
    </section>`;
  }
  return '';
}

function renderReworkExample(){
  return `<section class="story-evidence story-rework" id="retake" aria-label="苏泊尔镜头返工案例">
    <h3>苏泊尔保温桶 · 多出来的第五个餐盒</h3>
    <div class="story-rework-comparison" aria-label="返工前后的镜头方案">
      <div><span>原方案</span><strong>8 秒</strong><p>逐盒快切，试片出现多余餐盒与食物漂移。</p></div>
      <div><span>修订方案</span><strong>4 秒</strong><p>用一桶四盒的参考图固定商品结构，先展示全貌，再依次给四个固定盒位各一个近景。</p></div>
    </div>
    <dl class="story-asset-rules">
      <div><dt>发现问题与取舍</dt><dd>8 秒内限制餐盒移动仍会重复建模，纯调 Prompt 治标不治本；果断缩短为 4 秒并固定“一桶四盒”摆位与参考图结构。</dd></div>
      <div><dt>规则沉淀与研发验收</dt><dd>把时长、盒数、摆位与参考图校验写入 SKU Skill 前置检查，配合 P0 定义的局部重跑机制，单镜头返工不再触发整片重做。</dd></div>
      <div><dt>验证与持续迭代</dt><dd>该 SKU 的 7 组回归检查与 3 份代表任务计划全部通过；同类规则沉淀为团队可复用指引，一线新卡点持续反哺研发与 Skill 迭代。</dd></div>
    </dl>
    <p class="story-source">依据苏泊尔 3.1L 保温桶 SKU Skill 迭代与试片记录。</p>
  </section>`;
}

function renderProjectStory(id){
  const e=escapeHTML,s=projectStories[id],p=projects[id];
  const officialMap={notv:['查看 Studio Work 产品介绍','https://studio.nodesk.art/studio-work'],nostudio:['查看 NoStudio 官网','https://studio.nodesk.art/']};
  const official=officialMap[id]?`<a class="story-official-btn" href="${officialMap[id][1]}" target="_blank" rel="noopener noreferrer">${officialMap[id][0]} ↗</a>`:'';
  const repoLink=p.url?`<a class="story-official-btn" href="${e(p.url)}" target="_blank" rel="noopener noreferrer">查看 GitHub 源码 ↗</a>`:'';
  const stepCards=`<section class="story-flow" aria-label="核心工作流"><ol>${s.steps.map(([label,text],i)=>`<li><span>Step ${i+1} · ${e(label)}</span><p>${e(text)}</p></li>`).join('')}</ol></section>`;
  return `<article class="project-story">
    <header class="story-heading"><div><p>${e(s.context)}</p><h2 id="dialog-title">${e(s.name)}<small>（${e(s.descriptor)}）</small></h2></div>${official||repoLink}</header>
    <div class="story-overview">
      <section class="story-first-read" aria-label="核心叙事">
        <h3>${e(s.thesis)}</h3>
        <dl>
          <div><dt>业务痛点</dt><dd>${e(s.problem)}</dd></div>
          <div><dt>我的工作</dt><dd>${e(s.role)}</dd></div>
        </dl>
        <section class="story-impact" aria-label="核心结果">
          <h4>落地结果</h4>
          <p class="story-value">${e(s.value)}</p>
          ${s.valueNote?`<p class="story-value-note">${e(s.valueNote)}</p>`:''}
        </section>
      </section>
      <div class="story-primary-media">${storyMedia(id,p)}</div>
    </div>
    ${stepCards}
    ${id!=='notv'?renderStoryEvidence(id):''}
  </article>`;
}

document.addEventListener('click',event=>{
  const evidence=event.target.closest('[data-story-evidence]');
  if(evidence){
    const id=evidence.dataset.storyEvidence;
    const heading=evidence.closest('.project-story').querySelector(id?`#${id} h3`:'.story-evidence h3');
    if(!heading)return;
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start'});
    return;
  }
  const chapter=event.target.closest('[data-story-time]');
  if(chapter){
    const video=chapter.closest('.project-story').querySelector('.story-recording video');
    video.currentTime=Number(chapter.dataset.storyTime);
    video.scrollIntoView({block:'nearest'});
    video.focus({preventScroll:true});
    video.play().catch(()=>{});
    return;
  }
  const button=event.target.closest('[data-story-screen]');
  if(!button)return;
  const explorer=button.closest('.story-explorer');
  explorer.querySelectorAll('[data-story-screen]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  explorer.querySelectorAll('.story-screen').forEach((panel,i)=>{panel.hidden=String(i)!==button.dataset.storyScreen;});
});
