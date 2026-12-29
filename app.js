
const $=s=>document.querySelector(s)
const iconPaths={
 moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6ZM17 11.5h1',
 save:'M6 3h12v18l-6-4-6 4Z',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',
 check:'M5 12l5 5L20 6',ok:'M7 12l3 3 6-7M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 light:'M9 21h6m-6-4c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1m-1 7h1',
 zoom:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',close:'M5 5l14 14M5 19L19 5',
 book:'M12 6C8 3 5 4 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3 0-6-1-10 2v14',
 pen:'M4 16L16 4l4 4L8 20H4ZM13 7l4 4M13 20h8',target:'M3 19V5m0 14h18M4 12h4V6h5v9h5v-5h3'
}
function ico(name,size=18){
 return `<svg class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[name]}"/></svg>`
}
const btn=(action,body,cls='',label='')=>`<button data-action="${action}" class="${cls}" ${label?`title="${label}" aria-label="${label}"`:''}>${body}</button>`
const link=(to,s,cls='')=>`<a href="#${to}" class="${cls}">${s}</a>`
const storeKey='mech.review.v1'
let data={done:[],marks:[],answers:{},last:{},notes:{}}
try{Object.assign(data,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(storeKey,JSON.stringify(data))}catch{notify('浏览器未允许保存，当前进度仅本次有效。')}}
let timer
function notify(s){clearTimeout(timer);$('#status').textContent=s;timer=setTimeout(()=>$('#status').textContent='',2400)}
const pages={q:'教材例题',e:'随堂练习',g:'画图训练',l:'公式速查',t:'自测'}
const all={...problems,...exams},mains=['8-15a','8-15b','8-15c','8-15d']
const sets=['静力学','材料力学','应力与稳定','弯曲加练']
const training=[
 ['受力分析图','F-3','隔离整体，去掉两个支座，补上支反力。再从内铰 B 处分开，分别画左右两部分。','先画外力和支反力，再数每个构件受几个力。右半架上只有两个铰，力的作用线沿两个铰的连线。'],
 ['轴力图','II-1N','把左段截面的内力设为向右。依次算三个截面的轴力，拉正压负。','遇到向右的集中力，轴力图向下跳。在没有轴向分布载荷的区段画水平线。'],
 ['扭矩图','7-9','选定一个外力偶旋向为正，把左段所有外力偶矩相加，再取相反数。','每个集中力偶决定一次跳跃。比较各段扭矩的绝对值，注意它与单个外力偶的大小不同。'],
 ['剪力图','8-8','先算支座反力。从 A 往右，逐点记下 D 和 C 两侧的剪力。','集中力让剪力跳变，均布载荷让剪力倾斜。取向下的 q 为正，斜率为 −q，曲线下的有向面积给出弯矩增量。'],
 ['弯矩图','8-8','从 A 点零弯矩出发，算出 AD、DC、CB 三段剪力面积，在同一横轴位置标出弯矩值。','无分布载荷时画直线，向下均布时画开口向下的抛物线。弯矩的斜率等于剪力，剪力过零或突变换号处都要检查极值。'],
 ['集中力偶','II-5','分别计算 D 点左边和右边的弯矩。检验力偶是否使剪力发生跳变。','集中力偶引起弯矩突变。按逆时针为正，从左到右弯矩的跳变量等于外力偶矩的相反数。']
]
const formula=(s,block=false)=>katex.renderToString(s,{displayMode:block,throwOnError:true,strict:'ignore'})
const math=s=>s.replace(/\$([^$]+)\$/g,(_,e)=>formula(e))
function steps(lines){
 let i=0
 return `<div class="steps">${lines.map(s=>{
  let t=s.slice(1)
  if(s[0]==='#')return `<h3><span>${++i}</span>${t}</h3>`
  if(s[0]==='@')return `<div class="eq">${formula(t,true)}</div>`
  if(s[0]==='>')return `<div class="result">${ico('ok',20)}<div>${math(t)}</div></div>`
  if(s[0]==='!')return `<div class="trap"><b>易错点</b>${math(t)}</div>`
  return `<p>${math(s)}</p>`
 }).join('')}</div>`
}
const fig=(i,f)=>exams[i]?paperFigure(i,f):figure(i,f)
const isBig=id=>mains.includes(id)
const groupId=i=>isBig(i)?'8-15':i
const mastered=i=>i==='8-15'?mains.every(mastered):data.done.includes(i)
const getSeries=()=>mode==='q'?ids:examIds
const num=i=>exams[i]?i.split('-')[1]:isBig(i)?`8-15 (${i.at(-1)})`:i
const title=i=>`${exams[i]?'测试（'+exams[i].page+'） · '+(i.startsWith('F')?'受力图 ':'计算 '):''}${num(i)}　${isBig(i)?parts[mains.indexOf(i)]:all[i].name}`
const seq=(arr,index,fn,label='下一题')=>`<div class="seq">${index?link(fn(arr[index-1]),ico('back',15)+'上一'+label.at(-1)):''}<span>${arr===ids?'分题 ':''}${index+1} / ${arr.length}</span>${link(fn(arr[(index+1)%arr.length]),(index===arr.length-1?'回到开头':label)+ico('next',15))}</div>`
const doneTick=i=>mastered(i)?`<i class="tick">${ico('check',13)}</i>`:(data.marks.includes(i)||(i==='8-15'&&mains.some(k=>data.marks.includes(k))))?ico('save',15):'<i class="tick wait"></i>'
let mode,id,view=0
function uiTop(){
 document.body.classList.toggle('dark',!!data.dark)
 $('nav').innerHTML=Object.entries(pages).map(([m,t])=>link(m+'/'+(data.last[m]||defaults[m]),t,m===mode?'active':'')).join('')
 $('.tools').innerHTML=btn('marks',ico('save')+`<span>复练${data.marks.length?' '+data.marks.length:''}</span>`,'','复练清单')+btn('print',ico('print'),'','打印复习资料')+btn('theme',ico(data.dark?'sun':'moon'),'','切换日夜模式')
}
function progress(arr){
 let c=arr.filter(mastered).length
 return `<div class="between"><b>${pages[mode]}</b><small>已掌握 <strong>${c}</strong> / ${arr.length}</small></div><progress max="${arr.length}" value="${c}"></progress>`
}
function directory(){
 if(mode==='q'||mode==='e'){
  const q=mode==='q'
  return progress(q?bookIds:examIds)+(q?chapters:examGroups).map(([n,name,list])=>`<div class="chapter"><div class="cap">${q?'第 '+Number(n)+' 章':'测试（'+exams[list[0]].page+'）'}<em></em>${name}</div>`+
   list.map(i=>{
    const v=i==='8-15'?(isBig(id)?id:mains.find(k=>!mastered(k))||mains[0]):i
    return link(mode+'/'+v,`<b>${num(i)}</b><span>${all[v].name}</span>${doneTick(i)}`,groupId(id)===i?'item sel':'item')
   }).join('')+'</div>').join('')+
   (q?link('e/F-1',ico('pen')+'随堂练习'+ico('next',15),'go'):link('t/0',ico('check')+'选择与判断'+ico('next',15),'go'))
 }
 if(mode==='t'){
  const count=Object.keys(data.answers).length,wrong=tests.filter(b=>data.answers[b.i]!=null&&data.answers[b.i]!==b.a)
  return `<div class="between"><b>自测进度</b><small>${count-wrong.length} 题正确</small></div><progress max="36" value="${count-wrong.length}"></progress>`+sets.map((s,n)=>`<div class="chapter"><div class="cap">${s}</div><div class="qnums">${tests.filter(b=>setNum(b.i)===n).map(({i,a})=>link('t/'+i,(i%10+1)+(data.answers[i]==null?'':data.answers[i]===a?'✓':'×'),(id==i?'current ':'')+(data.answers[i]==null?'':data.answers[i]===a?'yes':'no'))).join('')}</div></div>`).join('')+btn('retry','重做错题 · '+wrong.length,'go')+btn('reset','重新自测','go')
 }
 let arr=mode==='l'?lessons.map(l=>l.name):training.map(t=>t[0])
 return `<b>${pages[mode]}</b><div class="chapter">${arr.map((t,i)=>link(mode+'/'+i,`<b>${String(i+1).padStart(2,'0')}</b>${t}`,'item '+(id==i?'sel':''))).join('')}</div>`+
 (mode==='g'?link('l/4',ico('book')+'剪力与弯矩公式','go'):link('t/0',ico('pen')+'开始自测','go'))
}
const setNum=n=>Math.floor(n/10)
const aside=()=>{$('aside').innerHTML=directory()+`<small class="saveinfo">学习记录仅保存在当前浏览器</small>`}
function head(kicker,actions=''){
 return `<div class="between pre">${btn('dir',ico('list')+'目录','mobile')}<span>${kicker}</span>${actions}</div>`
}
const picture=(id,v)=>v===3?elasticUI(id):v===2?plotUI(id):fig(id,v===1)
function diagram(i,v){
 return `<div class="stage"><div class="between"><div class="switch">${['题图',i[0]==='7'?'旋向标记':i.startsWith('III-')?'参考图':i==='II-2'||i==='II-7'?'分析图':'受力图',...(plots[i]?['内力图']:[]),...(isBig(i)?['挠曲线']:[])].map((s,k)=>btn('view'+k,s,v===k?'on':'')).join('')}</div>${btn('zoom',ico('zoom'),'','放大图形')}</div><div id="art">${picture(i,v)}</div></div>`
}
function testThreeBar(quiz=false){
 const theory='判断 10 题 × 2 分',calc='计算 2 题 × 15 分'
 return '<div class="paper-score"><b>满分 50 分</b>'+(quiz?theory:link('t/20',theory))+'<span>＋</span>'+(quiz?link('e/III-1',calc):calc)+'</div>'
}
function problem(i){
 const p=all[i],big=isBig(i),q=mode==='q',arr=getSeries(),index=arr.indexOf(i)
 const group=q?chapters.find(v=>v[2].includes(groupId(i))):examGroups.find(v=>v[2].includes(i))
 const kicker=q?`第 ${+group[0]} 章　${group[1]}<em></em>教材 P${p.page}`:`随堂测试（${p.page}）<em></em>${group[1]}`
 const partsNav=big?`<div class="parts">${mains.map((k,n)=>link('q/'+k,`<span>(${k.at(-1)})</span>${parts[n]}${mastered(k)?ico('check',14):''}`,i===k?'on':'')).join('')}</div>`:''
 const headNo=q?groupId(i):'第 '+num(i)+' 题'
 return head(kicker,btn('mark',markLabel(),'mark'))+
 `<h1><span>${headNo}</span>${p.title}</h1>${partsNav}${p.page==='三'?testThreeBar():''}
 <p class="question">${math(p.question)}</p>${diagram(i,view)}
 <div class="actions">${btn('solution',ico('book')+'展开解析'+ico('down',15),'primary')}${btn('hint',ico('light')+'提示')}${btn('note',ico('pen')+'笔记')}${btn('done',doneLabel(),'done')}</div>
 <div id="hint" hidden>${math(p.hint)}</div>
 <div id="note" hidden><label for="draft">本题笔记 · 仅在本机保存</label><textarea id="draft" rows="4" placeholder="记录容易出错的步骤或下次想重做的部分"></textarea></div>
 <div id="solution" hidden></div>${seq(arr,index,k=>mode+'/'+k)}
 ${!q?link('t/'+({'一':0,'二':10,'三':20}[p.page]),(p.page==='三'?'练习本卷判断题 ':'练习本卷选择与判断 ')+ico('next',15),'related'):''}`
}
function markLabel(){return ico('save')+(data.marks.includes(id)?'已加入复练':'加入复练')}
function doneLabel(){return ico('ok')+(mastered(id)?'已掌握':'标为掌握')}
function quiz(i){
 const b=tests[i],answer=data.answers[i],answered=answer!=null,group=setNum(i)
 return head((group===3?'补充自测':'随堂测试（'+'一二三'[group]+'）')+'<em></em>'+sets[group])+`<h1>第 ${i%10+1} 题</h1>${group===2?testThreeBar(true):''}<p class="question">${b.q}</p>
 <div class="answers">${b.options.map((s,k)=>btn('opt'+k,`<b>${'ABCD'[k]}</b><span>${s}</span>`+(answered?k===b.a?ico('ok'):k===answer?ico('close'):'':''),answered?k===b.a?'correct':k===answer?'incorrect':'':'')).join('')}</div>
 ${answered?`<div class="feedback ${answer===b.a?'':'wrong'}"><b>${answer===b.a?'答对了':'正确选项为 '+'ABCD'[b.a]}</b><p>${b.why}</p>${btn('again','再答一次')}</div>`:''}
 ${seq(tests.map(t=>t.i),i,k=>'t/'+k)}
 <div class="actions">${btn('retry','重做错题')}${btn('dir',ico('list')+'答题卡','mobile')}</div>`
}
function guide(i){
 const [name,k,task,rule]=training[i],p=all[k]
 return head('画图训练<em></em>'+(exams[k]?'测试（'+p.page+'）第 '+num(k)+' 题':num(k)))+`<h1>${name}</h1><p class="question">${task}</p>
 <div class="stage">${fig(k,false)}</div>${sketch()}
 <div class="actions">${btn('compare',ico('target')+'对照'+name,'primary')}${link((exams[k]?'e/':'q/')+k,'完整例题'+ico('next',15),'go')}</div>
 <div id="compare" hidden><p>${rule}</p>${i===0?fig(k,true):plotUI(k)}${steps(p.steps)}</div>
 <h3>交卷前检查</h3><div class="checklist">${(i===0?['已隔离构件，去掉原支座','已画主动力与全部约束反力','内力成对反向，二力杆沿两铰连线']:['横轴 x 与关键截面对齐','纵轴写出内力符号和单位','标明正负、跳变两侧值和极值','用端点条件或整体平衡复核']).map(t=>`<label><input type="checkbox">${t}</label>`).join('')}</div>
 ${seq(training.map((_,j)=>j),i,k=>'g/'+k,'下一图')}`
}
const defaults={q:'8-15a',e:'F-1',l:'0',g:'0',t:'0'}
const valid=(m,i)=>m==='q'?ids.includes(i):m==='e'?examIds.includes(i):['t','l','g'].includes(m)&&/^\d+$/.test(i)&&+i<({t:tests,l:lessons,g:training}[m]).length
function render(reset=true){
 $('#modal').close()
 const [m,i]=location.hash.slice(1).split('/')
 mode=Object.hasOwn(pages,m)?m:'q'
 id=valid(mode,i)?i:valid(mode,data.last[mode])?data.last[mode]:defaults[mode]
 data.last[mode]=id;save()
 view=0;uiTop();aside()
 $('article').innerHTML=mode==='t'?quiz(+id):mode==='g'?guide(+id):mode==='l'?head('公式速查<em></em>'+lessons[id].name)+`<h1>${lessons[id].title}</h1>`+steps(lessons[id].steps)+seq(lessons.map((_,i)=>i),+id,k=>'l/'+k,'下一节'):problem(id)
 if($('#draft'))$('#draft').value=data.notes[id]||''
 if(mode==='g')drawSheet()
 document.title=(all[id]?title(id):pages[mode])+' · 工程力学'
 if(reset){window.scrollTo(0,0);if($('aside .sel'))$('aside').scrollTop=Math.max(0,$('aside .sel').offsetTop-$('aside').clientHeight+60)}
}

function modal(title,content,cls=''){
 const d=$('#modal')
 d.className=cls
 d.innerHTML=`<div class="between dialogtop"><b>${title}</b>${btn('close',ico('close'),'','关闭')}</div>${content}`
 d.showModal()
}
function flag(key){
 const a=data[key]
 if(a.includes(id))a.splice(a.indexOf(id),1);else a.push(id)
 save();uiTop();aside()
}
function sectionPrint(type){
 const question=(p)=>`<section><h2>${title(p.id)}</h2>${p.page==='三'?testThreeBar():''}<p>${math(p.question)}</p>${fig(p.id,false)}
 ${plots[p.id]?chart(p.id)+(plots[p.id].note?`<small>${plots[p.id].note}</small>`:''):fig(p.id,true)}${steps(p.steps)}</section>`
 return type==='q'||type==='e'?(type==='q'?ids:examIds).map(k=>question(all[k])).join(''):
 type==='l'?lessons.map(l=>`<section><h2>${l.name} · ${l.title}</h2>${steps(l.steps)}</section>`).join(''):
 type==='t'?tests.map(b=>`<div class="testprint"><h3>${b.i+1}. ${b.q}</h3>${b.options.map((s,k)=>'ABCD'[k]+' '+s).join('　')}<p><b>${'ABCD'[b.a]}</b>　${b.why}</p></div>`).join(''):
 type==='g'?training.map((s,i)=>`<section><h2>${s[0]}</h2>${s[2]}${fig(s[1],false)}${i===0?fig(s[1],true):chart(s[1])}<p>${s[3]}</p></section>`).join(''):
 type==='one'?question(all[id]):['q','e','l','t'].map(sectionPrint).join('')
}
async function printBook(key){
 $('#modal').close();$('#printbook').innerHTML=sectionPrint(key)
 document.body.classList.add('printing')
 await new Promise(resolve=>requestAnimationFrame(resolve))
 await document.fonts.ready
 window.print()
}
window.addEventListener('afterprint',()=>{document.body.classList.remove('printing');$('#printbook').innerHTML=''})
function toggleSolution(b){
 const s=$('#solution')
 s.hidden=!s.hidden
 b.innerHTML=ico('book')+(s.hidden?'展开解析':'收起解析')+ico(s.hidden?'down':'up',15)
 b.setAttribute('aria-expanded',!s.hidden)
 if(!s.hidden){
  const analysisFig=(plots[id]?`<h3>内力图</h3>${chart(id)}<small>${plots[id].note||'横轴 x 表示截面位置。'}</small>`:`<h3>${id.startsWith('III-')?'参考图':'分析图'}</h3>${fig(id,true)}`)
  const body=steps(all[id].steps)
  s.innerHTML=isBig(id)?body+analysisFig:analysisFig+body
  b.closest('.actions').scrollIntoView({block:'start'})
 }
}
function rangeUpdate(el){
 let k=el.dataset.plot,v=Number(el.value),box=el.closest('.plot')
 box.querySelector('#chart').innerHTML=el.hasAttribute('data-elastic')?elasticGraph(k,v):chart(k,v)
 box.querySelector('.readout').innerHTML=el.hasAttribute('data-elastic')?elasticValue(k,v):cutReadout(k,v)
}
document.addEventListener('input',e=>{
 const el=e.target
 if(el.matches('[data-plot]'))rangeUpdate(el)
 if(el.id==='draft'){data.notes[id]=el.value;save()}
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b){if(e.target===$('#modal'))$('#modal').close();return}
 if(b.tagName==='A'){if(b.closest('dialog'))$('#modal').close();return}
 if(b.hasAttribute('data-x')){
  const slider=b.closest('.plot').querySelector('input')
  slider.value=b.dataset.x;rangeUpdate(slider);return
 }
 const a=b.dataset.action||''
 if(a.startsWith('view')){
  view=+a.at(-1);$('.stage').outerHTML=diagram(id,view);return
 }
 if(a.startsWith('opt')){
  if(data.answers[id]!=null)return
  data.answers[id]=+a.at(-1);render(false);return
 }
 if(a.startsWith('print-'))return printBook(a.slice(6))
 switch(a){
  case 'dir':modal('目录',directory(),'directory');break
  case 'theme':data.dark=!data.dark;save();uiTop();$('canvas')?.paint();break
  case 'undo':$('canvas').strokes.pop();$('canvas').paint();break
  case 'erase':$('canvas').strokes=[];$('canvas').paint();break
  case 'close':$('#modal').close();break
  case 'hint':case 'note':case 'compare':{
   const el=$('#'+a);el.hidden=!el.hidden;b.classList.toggle('on',!el.hidden)
   b.setAttribute('aria-expanded',!el.hidden)
   if(a==='note'&&!el.hidden)$('#draft').focus()
   if(a==='compare'){b.innerHTML=ico('target')+(el.hidden?'对照'+training[id][0]:'收起对照');if(!el.hidden)b.closest('.actions').scrollIntoView()}
   break
  }
  case 'solution':toggleSolution(b);break
  case 'zoom':modal(title(id),`<div class="stage">${picture(id,view)}</div>`,'large');break
  case 'mark':flag('marks');b.innerHTML=markLabel();notify(data.marks.includes(id)?'已加入复练清单':'已移出复练清单');break
  case 'marks':modal('复练清单',data.marks.length?data.marks.map(k=>link((exams[k]?'e/':'q/')+k,title(k)+ico('next'),'go')).join(''):'<p>在题目右上角选择「加入复练」，就能在这里集中重做。</p>');break
  case 'done':flag('done');b.innerHTML=doneLabel();notify(mastered(id)?'已记录掌握进度':'已取消掌握');if(isBig(id))$('.parts a.on').innerHTML=`<span>(${id.at(-1)})</span>${parts[mains.indexOf(id)]}${mastered(id)?ico('check',14):''}`;break
  case 'again':delete data.answers[id];render(false);break
  case 'retry':{
   const wrong=tests.find(t=>data.answers[t.i]!=null&&data.answers[t.i]!==t.a)
   if(!wrong){$('#modal').close();notify('目前没有错题');break}
   delete data.answers[wrong.i];save()
   if(wrong.i==id)render();else location.hash='t/'+wrong.i
   break
  }
  case 'reset':modal('重新自测','<p>清除 36 道自测题的答题记录？教材、练习和笔记将保留。</p>'+btn('confirm','清除自测记录','primary'));break
  case 'confirm':data.answers={};save();if(id==='0')render();else location.hash='t/0';break
  case 'print':modal('打印或另存为 PDF',(all[id]?btn('print-one','当前题目与完整解析','go'):'')+btn('print-'+mode,pages[mode]+' · 全部内容','go')+btn('print-all','整本资料 · 含解析和自测答案','go'));break
 }
})
window.addEventListener('hashchange',()=>render())
render()

function sketch(){
 return `<details class="sketch"><summary>${ico('pen')}在草稿板上试画</summary><div class="sketchrow"><span>手指或鼠标绘图</span>${btn('undo','撤销')}${btn('erase','清空')}</div><canvas width="1200" height="800" aria-label="本题临时草稿板"></canvas><small>临时草稿，切换页面后清空。</small></details>`
}
function drawSheet(){
 const el=$('canvas')
 if(!el)return
 let pointer=null
 const ctx=el.getContext('2d')
 function paint(){
  const ink=getComputedStyle(document.body).getPropertyValue('--blue')
  ctx.clearRect(0,0,1200,800)
  ctx.strokeStyle=ink
  ctx.lineWidth=el.clientWidth<500?5:3.5
  ctx.lineCap=ctx.lineJoin='round'
  for(const stroke of el.strokes){
   ctx.beginPath()
   ctx.moveTo(...stroke[0])
   for(const p of stroke)ctx.lineTo(...p)
   ctx.stroke()
  }
 }
 el.strokes=[]
 el.paint=paint
 function point(e){
  const r=el.getBoundingClientRect()
  return [(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*800/r.height]
 }
 el.onpointerdown=e=>{
  if(pointer!==null||e.button!==0)return
  pointer=e.pointerId
  el.setPointerCapture(pointer)
  el.strokes.push([point(e)])
  paint()
 }
 el.onpointermove=e=>{
  if(e.pointerId===pointer){el.strokes.at(-1)?.push(point(e));paint()}
 }
 el.onlostpointercapture=()=>{pointer=null}
}
