/* Local simulation contracts. No network, model calls, or real billing. */
(function(root){
const clone=x=>JSON.parse(JSON.stringify(x));
function requireThat(v,msg){if(!v)throw Error(msg)}
const ASSETS=[['a-front','云白正面','A','front'],['a-side','云白侧面','A','side'],['a-back','云白背面','A','back'],['b-front','樱粉正面','B','front'],['b-side','樱粉侧面','B','side'],['b-back','樱粉背面','B','back'],['common','通用细节',null,'detail']].map(([id,name,variant,angle])=>({id,name,variant,angle,status:'active'}));
function newNS(){return {kind:'ns',role:'maintainer',variant:'A',version:1,baseVersion:1,dirty:false,draft:{A:{},B:{}},published:{A:{},B:{}},assets:clone(ASSETS),selected:[],exception:'',reference:null,ackVersion:0,log:[]}}
function asset(s,id){return s.assets.find(a=>a.id===id)}
function ns(s,a){
 const edit=()=>requireThat(s.role==='maintainer','当前角色只能查看或引用，不能修改商品');
 const task=()=>requireThat(s.role!=='viewer','只读角色不能保存任务引用');
 if(a.type==='role'){s.role=a.value;return s}
 if(a.type==='variant'){s.variant=a.value;s.selected=[];return s}
 if(a.type==='bind'){edit();let x=asset(s,a.id);requireThat(x&&x.status==='active','素材已停用，请选择有效素材');requireThat(!x.variant||x.variant===s.variant,'款式不匹配，不能把其他色款绑定到当前商品');requireThat(x.angle===a.slot||x.angle==='detail','素材视角不匹配，请核对槽位用途');s.draft[s.variant][a.slot]=a.id;s.dirty=true}
 if(a.type==='unbind'){edit();delete s.draft[s.variant][a.slot];s.dirty=true}
 if(a.type==='save'){edit();requireThat(s.dirty,'没有待保存的改动');requireThat(s.baseVersion===s.version,'版本冲突：远端已更新。草稿已保留，请重新载入后编辑');Object.values(s.draft).forEach(v=>Object.values(v).forEach(id=>requireThat(asset(s,id).status==='active','存在已停用素材，先解除或更换')));s.published=clone(s.draft);s.version++;s.baseVersion=s.version;s.dirty=false}
 if(a.type==='discard'){s.draft=clone(s.published);s.baseVersion=s.version;s.dirty=false}
 if(a.type==='select'){task();let x=asset(s,a.id);requireThat(x&&x.status==='active','素材已停用，不能新增引用');requireThat(!x.variant||x.variant===s.variant,'任务选材与当前色款不一致');if(s.selected.includes(a.id))s.selected=s.selected.filter(id=>id!==a.id);else s.selected.push(a.id)}
 if(a.type==='reference'){task();requireThat(!s.dirty,'商品仍有草稿，请保存或取消后再确认引用');requireThat(s.selected.length,'请至少选择一个本次任务要用的素材');s.selected.forEach(id=>requireThat(asset(s,id).status==='active','已选素材失效，请重新选择'));let ready=Object.keys(s.published[s.variant]).length===3;requireThat(ready||(a.reason||'').trim().length>=6,'标准仍有缺口，请补齐或填写至少6字的本次例外理由');s.reference={version:s.version,variant:s.variant,assets:clone(s.selected.map(id=>asset(s,id))),reason:ready?'':a.reason,confirmedAt:new Date().toISOString()};s.ackVersion=s.version}
 if(a.type==='external'){s.version++;if(!s.dirty)s.baseVersion=s.version}
 if(a.type==='keep'){task();requireThat(s.reference,'请先保存任务引用');s.ackVersion=s.version}
 if(a.type==='adopt'){task();requireThat(s.reference,'没有可更新的引用');s.variant=s.reference.variant;s.selected=s.reference.assets.filter(x=>asset(s,x.id)?.status==='active').map(x=>x.id);s.reference=null;s.ackVersion=0}
 if(a.type==='disable'){edit();asset(s,a.id).status='inactive';s.version++;if(!s.dirty)s.baseVersion=s.version}
 s.log.unshift({action:a.type,version:s.version,time:new Date().toLocaleTimeString()});return s
}
function newTV(){return {kind:'tv',brief:'制作15秒杯子视频，展示外观、饮水动作和收尾。',hasRef:false,budget:80,spent:0,phase:'input',planVersion:0,confirmed:0,contextVersion:1,planContext:0,model:'Fast（演示路由）',units:[],pending:[],proposal:null,qc:[false,false,false],run:0,log:[],exported:null}}
function addlog(s,event){s.log.unshift({event,time:new Date().toLocaleTimeString(),plan:s.planVersion,context:s.contextVersion})}
function tv(s,a){
 const budget=cost=>requireThat(s.spent+cost<=s.budget,`预算不足：已预留 ${s.spent} + 本次 ${cost} > 上限 ${s.budget}。请调整预算或缩小范围`);
 const fresh=()=>requireThat(s.planContext===s.contextVersion&&s.confirmed===s.planVersion,'计划未确认或上下文已变更，请重新生成并确认计划');
 const start=(ids,cost,type)=>{requireThat(!s.pending.length,'已有运行中的请求，请勿重复提交');budget(cost);s.spent+=cost;s.run++;s.pending=ids;s.runType=type;s.phase='running';s.qc=[false,false,false];ids.forEach(id=>{let u=s.units.find(x=>x.id===id);u.status='running';u.attempt++;u.job=`demo-${s.run}-${id}`});};
 if(a.type==='build'){
  requireThat(s.phase!=='running','先完成或取消当前运行');requireThat(a.brief.trim().length>=8,'请补充视频目标、主体与用途');requireThat(a.hasRef,'缺少饮水动作参考：请确认已准备参考视频，或重新定义无动作方案');requireThat(Number.isFinite(Number(a.budget))&&Number(a.budget)>=s.spent+45,`本轮3单元预计45演示点，预算须覆盖已预留 ${s.spent} + 本轮45`);
  s.brief=a.brief;s.hasRef=a.hasRef;s.budget=Number(a.budget);s.planVersion++;s.planContext=s.contextVersion;s.confirmed=0;s.phase='plan';s.pending=[];s.proposal=null;s.qc=[false,false,false];s.exported=null;
  s.units=[['U1','商品外观','产品正面图','5秒 / 静态持杯'],['U2','饮水动作','实拍动作视频＋产品侧面图','5秒 / 单一杯盖状态'],['U3','收尾与卖点','产品背面图','5秒 / 包装与文案分离']].map(([id,title,ref,description])=>({id,title,ref,description,prompt:`${title}；保持商品颜色、结构与标志。`,status:'pending',attempt:0,revision:1,job:null}));
 }
 if(a.type==='budget'){requireThat(Number(a.value)>=s.spent,'预算不能低于已预留金额');s.budget=Number(a.value)}
 if(a.type==='confirm'){requireThat(s.phase==='plan','当前没有待确认计划');s.confirmed=s.planVersion;s.phase='confirmed'}
 if(a.type==='pilot'){fresh();requireThat(s.phase==='confirmed','只有已确认计划可以提交首条');start(['U1'],15,'pilot')}
 if(a.type==='finish'){
  requireThat(s.phase==='running'&&s.pending.length,'没有运行中的模拟任务');let ids=[...s.pending];s.pending=[];
  ids.forEach(id=>{let u=s.units.find(x=>x.id===id);u.status=(a.scenario==='timeout'||(a.scenario==='partial'&&id==='U2'))?'failed':'success'});
  if(s.runType==='pilot')s.phase=s.units[0].status==='success'?'pilot_review':'confirmed';else s.phase=s.units.some(x=>x.status==='failed')?'partial':'review';
 }
 if(a.type==='approvePilot'){requireThat(s.phase==='pilot_review','先生成并检查首条');s.phase='batch_ready'}
 if(a.type==='rejectPilot'){requireThat(s.phase==='pilot_review','当前没有待审核首条');s.units[0].status='failed';s.phase='confirmed'}
 if(a.type==='batch'){fresh();requireThat(s.phase==='batch_ready','请先审核首条通过');start(['U2','U3'],30,'batch')}
 if(a.type==='retry'){fresh();requireThat(s.phase==='partial','当前没有可重试失败批次');let ids=s.units.filter(x=>x.status==='failed').map(x=>x.id);requireThat(ids.length,'没有失败单元');start(ids,15*ids.length,'retry')}
 if(a.type==='propose'){
  fresh();requireThat(['partial','review'].includes(s.phase),'请先得到批次结果再提出局部修改');let m=a.text.match(/U([123])/i);requireThat(m&&/(背景|场景)/.test(a.text),'请明确单元和修改内容，例如“U2 背景改为厨房，保留杯子颜色”');requireThat(!/(容量改|材质改|换商品|改成红色|改成粉色)/.test(a.text),'涉及商品事实变更，请更新上下文并重建计划');s.proposal={unit:'U'+m[1],text:a.text,cost:10};
 }
 if(a.type==='apply'){fresh();requireThat(s.proposal,'先生成修改提议');let p=s.proposal;budget(p.cost);let u=s.units.find(x=>x.id===p.unit);start([u.id],p.cost,'amend');u.prompt+='\n本次修改：'+p.text;u.revision++;s.proposal=null}
 if(a.type==='cancelProposal')s.proposal=null;
 if(a.type==='qc'){fresh();requireThat(s.phase==='review','全部单元成功后再质检');s.qc[a.index]=a.value}
 if(a.type==='export'){fresh();requireThat(s.phase==='review'&&s.units.every(x=>x.status==='success')&&s.qc.every(Boolean)&&!s.proposal,'请完成所有单元及三项质检，并处理未确认修改');s.exported={demo:true,notVideo:true,planVersion:s.planVersion,contextVersion:s.planContext,spent:s.spent,units:clone(s.units),qc:clone(s.qc)};s.phase='delivered'}
 if(a.type==='cancel'){requireThat(s.phase==='running','当前没有运行任务');s.pending.forEach(id=>s.units.find(x=>x.id===id).status='cancelled');s.pending=[];s.phase='cancelled'}
 if(a.type==='context'){requireThat(s.phase!=='running','先完成或取消运行再更新上下文');s.contextVersion++;s.confirmed=0;s.proposal=null;s.qc=[false,false,false];s.phase=s.units.length?'stale':'input'}
 if(a.type==='resetPlan'){requireThat(s.phase!=='running','先取消运行');s.phase='input';s.confirmed=0;s.proposal=null;s.qc=[false,false,false]}
 addlog(s,a.type);return s
}
const api={clone,newNS,ns,newTV,tv};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CaseEngine=api;
})(typeof window!=='undefined'?window:this);
