
const ink="var(--ink)", blue="var(--blue)", muted="var(--mut)", red="var(--red)", teal="var(--teal)", paper="var(--paper)"
function svg(label,body,h=232,w=600){
 return `<svg viewBox="0 0 ${w} ${h}" class="diagram" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title>${body}</svg>`
}
const line=(x,y,X,Y,c=ink,t=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${t}" ${d?'stroke-dasharray="'+d+'"':''}/>`
const path=(d,c=ink,t=2,f="none")=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${t}"/>`
const dot=(x,y,r=5,f=paper,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="2.5"/>`
const label=(x,y,s,c=ink,size=21,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}" class="${/^[A-Zαqlxbwyuθ]/.test(s)&&!s.includes(' ')?'mathlabel':''}">${String(s).replace(/([RMO])([ₐʙ])/g,(_,a,b)=>a+'<tspan font-size="14" dy="5">'+(b==='ₐ'?'A':'B')+'</tspan>')}</text>`
const tip=(x,y,a,c=blue,size=11)=>`<path d="M0 0L-${size} ${size*.41}L-${size*.8} 0L-${size} -${size*.41}Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`
const arrow=(x,y,X,Y,c=blue,t=2.6,n=12)=>line(x,y,X,Y,c,t)+tip(X,Y,Math.atan2(Y-y,X-x)*180/Math.PI,c,n)
const dim=(x,X,y,text)=>line(x,y-10,x,y+9,muted,1.3)+line(X,y-10,X,y+9,muted,1.3)+line(x,y,X,y,muted,1.3)+tip(x,y,180,muted,10)+tip(X,y,0,muted,10)+label((x+X)/2,y-8,text,muted,20)
const vdim=(x,y,Y,s)=>`<g transform="translate(${x} ${Y}) rotate(-90)">${dim(0,Y-y,0,s)}</g>`
function support(x,y,roller=false){
 let b=y+(roller?31:22)
 return path(`M${x} ${y}l-15 22h30Z`,ink,2,paper)+(roller?[-10,0,10].map(i=>dot(x+i,y+26.5,4,paper,ink)).join(''):'')+dot(x,y)+line(x-22,b,x+22,b)+Array.from({length:7},(_,i)=>line(x-16+i*6,b,x-22+i*6,b+7,muted,1.3)).join('')
}
function wall(x,y,h=92){
 return line(x,y-h/2,x,y+h/2,ink,4)+Array.from({length:Math.floor(h/8)},(_,i)=>line(x-10,y-h/2+8*i+8,x-1,y-h/2+8*i,muted,1.6)).join('')
}
function udl(x,X,y,q="q",h=50) {
 const n=Math.ceil((X-x)/25)
 return line(x,y-h,X,y-h,blue,2)+Array.from({length:n+1},(_,i)=>arrow(x+i*(X-x)/n,y-h,x+i*(X-x)/n,y-4,blue,2,10)).join('')+label((x+X)/2,y-h-11,q,blue,22)
}
function arc(x,y,r,clock=true,c=blue){
 const sign=clock?1:-1
 return path(`M${x-r*.72} ${y-sign*r*.69}A${r} ${r} 0 0 ${clock?1:0} ${x+r} ${y}`,c,2.8)+tip(x+r,y,sign*85,c,13)
}
function reaction(x,y,s,down=false,dx=17) {
 return arrow(x,down?y+3:y+54,x,down?y+54:y+3,teal,3)+label(x+dx,y+45,s,teal,20,dx>0?'start':'end')
}
const beam=(x,y,X,Y=y)=>line(x,y,X,Y,ink,6)
function flex(id,f){
 const k=id.at(-1),a=k==='a',b=k==='b',c=k==='c',d=k==='d'
 const x=65,X=524,y=116,m=a?340:360
 let s=beam(x,y,X)+arrow(X+4,y,575,y,muted,1.6)+label(575,y+22,'x',muted)
 if(!f) s+=arrow(x,y-2,x,24,muted,1.6)+label(x-16,26,'y',muted)
 s+=udl(a||b?m:x,X,y)
 if(a) {
  s+=(f?reaction(x,y,'Rₐ')+arc(x,y,35,false,teal)+label(x+44,y+25,'Mₐ',teal):wall(x,y,106))
  s+=label(x+16,y-14,'A')+label(m-15,y-14,'C')+label(X+16,y-12,'B')
  s+=dim(x,m,f?192:84,'a')+dim(x,X,f?230:192,'l')
 } else{
  const right=b?m:X
  s+=label(x-21,y+21,'A')+label(right+(d?23:-22),y+23,'B')+(b?label(X+16,y-12,'C'):'')
  if(f) s+=reaction(x,y,'Rₐ',b)+reaction(right,y,d?'N':'Rʙ',false,b?16:-16)
  else {
   s+=support(x,y)
   if(b) s+=support(right,y,true)
   if(c) s+=path(`M524 116v7l-11 5 22 7-22 7 22 7-11 5v6`,ink,2.5)+line(504,160,544,160)+label(486,155,'k',ink)
   if(d) s+=line(X,17,X,y,ink,4)+line(X-24,17,X+24,17)+dot(X,17)+dot(X,y)+vdim(566,17,y,'l₁')+label(488,47,'EA')
  }
  s+=dim(x,right,202,'l')+(b?dim(right,X,202,'a'):'')
 }
 return svg(parts['abcd'.indexOf(k)]+(f?'受力图，绿色为约束反力':'题图，蓝色为分布载荷'),s,a&&f?252:226)
}
function flexStrength(id,f){
 let s=''
 if(id==='8-8'){
  const y=95
  s=beam(46,y,436)+arrow(176,31,176,91)+label(176,22,'10 kN',blue,19)+udl(306,436,y,'5 kN/m',56)
  s+=f?reaction(46,y,'3.75 kN')+reaction(306,y,'11.25 kN'):support(46,y)+support(306,y,true)
  s+=['A','D','C','B'].map((a,i)=>label(46+i*130+(i===3?15:-18),81,a)).join('')
  s+=[46,176,306].map(x=>dim(x,x+130,188,'1 m')).join('')
  s+=path("M490 50h48v96h-48Z",ink,2.5,'var(--soft)')+dim(490,538,174,'b')+vdim(574,50,146,'2b')+line(474,98,553,98,muted,1.4,'6 4')
 }else{
  s=beam(32,94,452)+arrow(32,35,32,90)+arrow(452,35,452,90)+label(32,25,'P',blue)+label(452,25,'P',blue)
  s+=f?reaction(116,94,'P')+reaction(368,94,'P'):support(116,94)+support(368,94,true)
  s+=dim(32,116,188,'l / 3')+dim(116,368,188,'l = 6 m')+dim(368,452,188,'l / 3')
  s+=path('M490 48h38v100h-38v-7h33V55h-33Z M573 48h-38v100h38v-7h-33V55h33Z',ink,2,'var(--soft)')+line(478,98,585,98,muted,1.4,'6 4')+label(532,184,'2 × 16a',ink,19)
 }
 return svg(f?'支座反力示意':'梁和横截面',s,218)
}
function linkFigure(id,f) {
 let s=''
 if(id==='2-10'){
  if(!f){
   s=beam(130,236,130,56)+beam(130,56,480)+beam(376,116,480,56)+support(130,236)+support(376,116)+dot(130,56)+dot(480,56)
   s+=label(113,44,'B')+label(494,44,'A')+label(92,246,'O₂')+label(337,132,'O₁')
   s+=vdim(54,56,236,'600 mm')+label(530,115,'400 mm',muted,19)+line(500,120,449,82,muted,1.4)
   s+=arc(130,139,41,false)+label(194,182,'M₂',blue)+arc(411,115,40)+label(474,149,'M₁',blue)+path('M410 56Q410 75 419 91',muted,2)+label(373,78,'30°')
   s+=path("M130 74h18V56",muted,1.5)
  }else{
   s=beam(95,236,95,98)+beam(296,226,518,98)+arc(95,157,34,false)+arc(406,162,36)+label(154,198,'M₂',blue)+label(468,184,'M₁',blue)
   s+=arrow(95,98,180,98,teal)+arrow(518,98,434,98,teal)+label(156,86,'F',teal)+label(450,86,'F',teal)
   s+=label(74,101,'B')+label(536,92,'A')+label(70,262,'O₂')+label(296,254,'O₁')
   s+=arrow(95,236,27,236,teal)+arrow(296,226,366,226,teal)+vdim(570,98,226,'0.2 m')+line(300,226,567,226,muted,1,'4 5')
   s+=beam(216,32,368)+arrow(216,32,144,32,teal)+arrow(368,32,440,32,teal)+label(205,60,'B')+label(379,60,'A')
  }
 }else{
  const L=156,R=f?390:300,D=70,O=262,C=214,A=22
  s=path(`M${L} ${D}V${O}h-32Z`,ink,3,'var(--soft)')+beam(R,A,R,O)+arrow(R,A,R+84,A)+label(R+105,30,'F',blue)
  if(!f){
   s+=line(L,D,R,C,ink,4)+support(124,O)+support(R,O)+dot(L,O)+line(144,269,173,269)+dot(L,D)+dot(R,C)
   s+=vdim(55,D,O,'1200')+vdim(510,A,O,'1500')+vdim(416,C,O,'300')
   s+=line(124,238,124,206,muted,1.3)+line(124,221,L,221,muted,1.5)+tip(124,221,180,muted,8)+tip(L,221,0,muted,8)+label(94,228,'200',muted,18)+label(192,134,'45°')+label(280,157,'45°')
  }else{
   s+=arrow(L,D,L+72,D+72,teal)+arrow(R,C,R-72,C-72,teal)+arrow(L,D,L+72,D,red,2)+arrow(L,D,L,D+72,red,2)
   s+=label(205,58,'H',red)+label(136,128,'H',red)+label(270,127,'Fcd',teal)+arrow(L,O+54,L,O+2,blue)+label(212,307,'12 kN',blue)
   s+=arrow(124,O,52,O,teal)+arrow(124,O,124,313,teal)+arrow(R,O,464,O,teal)+arrow(R,O,R,O+54,teal)
   s+=label(54,246,'Oₓ',teal)+label(92,316,'Oᵧ',teal)+label(474,250,'Bₓ',teal)+label(424,316,'Bᵧ',teal)
  }
  s+=label(L-15,D-14,'D')+label(96,288,'O')+label(179,267,'E')+label(R-21,30,'A')+label(R-26,274,'B')+label(R-20,230,'C')
 }
 return svg(id+(f?' 分离构件的受力图':' 机构简图'),s,id==='2-10'?282:330)
}
function axial(id,f) {
 let s=''
 if(id==='5-2'){
  if(!f){
   s=wall(123,115,205)+beam(123,194,503)+beam(123,34,503,194)+dot(123,34)+dot(123,194)+dot(503,194)+vdim(47,34,194,'0.8 m')+dim(123,503,251,'1.9 m')
   s+=label(148,29,'B')+label(150,183,'C')+label(300,77,'d = 20 mm',muted,20)+path('M420 194 Q420 174 426 162',muted,1.6)+label(399,181,'α')
   s+=arrow(503,196,503,250)+label(523,248,'Q',blue)
  }else{
   s=beam(120,156,482)+arrow(482,156,242,55,teal,3)+arrow(482,156,482,242)+arrow(120,156,196,156,teal)+line(482,156,482,55,red,2,'5 4')+tip(482,55,-90,red)
   s+=label(220,48,'N',teal)+label(450,38,'N sin α',red)+label(105,187,'C')+label(180,143,'Cₓ',teal)+label(507,240,'Q',blue)+label(461,183,'A')+line(242,55,482,55,muted,1,'5 5')
  }
  if(!f)s+=label(530,200,'A')
 }else{
  s=dot(146,128,100,paper)+dot(146,128,70,'var(--soft)')+Array.from({length:6},(_,i)=>dot(146+85*Math.cos(i*Math.PI/3),128+85*Math.sin(i*Math.PI/3),8,paper,blue)).join('')
  s+=dim(76,216,139,'350 mm')+label(146,259,'6 个螺栓',muted,19)
  s+=path('M395 45h28v164h-28Z',ink,2,'var(--soft)')+line(321,60,395,60,ink,5)+line(321,195,395,195,ink,5)
  if(!f)s+=Array.from({length:6},(_,i)=>arrow(340,76+i*21,391,76+i*21)).join('')+label(354,41,'p',blue)
  else s+=arrow(423,127,539,127)+label(496,104,'p·πD²/4',blue,20)+arrow(395,60,300,60,teal)+arrow(395,195,300,195,teal)+label(332,44,'3N',teal)+label(332,226,'3N',teal)
  s+=label(440,259,f?'上下各等效 3 个螺栓':'油压作用于缸盖',muted,18)
 }
 return svg(id+(f?' 受力图':' 结构示意图'),s,278)
}
function shaft(id,f=false){
 const a=id==='7-9',x=a?[78,226,374,522]:[95,300,505],m=a?['2','2','6','2']:['B · 200 kW','A · 300 kW','C · 100 kW']
 let s=path('M49 103H551V135H49Z',ink,2.5,'var(--soft)')+line(26,119,573,119,muted,1.4,'9 7')
 x.forEach((v,i)=>{
  const pos=i===(a?2:1),c=pos?red:blue
  if(!a)s+=path(`M${v-13} 72h26v94h-26Z`,ink,2.5,paper)
  s+=path(`M${v+14} ${pos?64:174}C${v-39} ${pos?45:193},${v-39} ${pos?193:45},${v+14} ${pos?174:64}`,c,3)+tip(v+14,pos?174:64,pos?-22:22,c,14)
  s+=label(v,32,f?(a?['−2','−2','+6','−2']:['−6.367','+9.550','−3.183'])[i]:m[i],c,20)
  if(!a)s+=label(v,204,pos?'输入':'输出',c,18)
 })
 if(a||f)s+=label(300,a?213:235,'外力偶矩  (kN·m)',muted,18)
 return svg(id+' 轴上各外力偶和旋向',s,a?230:f?250:222)
}
function axialExample(){
 let s=beam(74,97,526)
 const x=[74,224,375,526]
 x.forEach((v,i)=>{
  const dir=i%2?1:-1
  s+=arrow(v,97,v+dir*60,97,blue,3)+label(v+dir*24,69,['8','12','7','3'][i],blue,22)+label(v,128,'ABCD'[i])
  if(i<3)s+=dim(v,x[i+1],174,'1 m')
 })
 return svg('轴向受力练习，四个外力从左至右为向左8、向右12、向左7、向右3千牛',s+label(300,30,'轴向外力  (kN)',muted,19),198)
}
function figure(id,f=false){
 if(id==='axial')return axialExample()
 if(id.startsWith('8-15'))return flex(id,f)
 if(id[0]==='8')return flexStrength(id,f)
 if(id[0]==='2')return linkFigure(id,f)
 if(id[0]==='7')return shaft(id,f)
 return axial(id,f)
}


const row=(symbol,unit,values,notes)=>({symbol,unit,values,notes})
const flat=(symbol,unit,values)=>row(symbol,unit,values.map(v=>[v,v]),values.map((v,i)=>[i+.5,v]))
const shear=(values,notes)=>row('F_S','kN',values,notes)
const moment=(values,notes)=>row('M','kN·m',values,notes)
const plots={
 axial:{x:[0,1,2,3],at:['A','B','C','D'],rows:[flat('F_N','kN',[8,-4,3])]},
 '7-9':{x:[0,1,2,3],at:['①','②','③','④'],rows:[flat('T','kN·m',[2,4,-2])],note:'图中 6 kN·m 的旋向取正。原题未标长度，横轴按力偶位置等距示意。'},
 '7-10':{x:[0,1,2],at:['B','A','C'],rows:[flat('T','kN·m',[6.367,-3.183])],note:'输入为正，外力偶按 B、A、C 排列。横轴按轮位等距示意。'},
 '8-8':{x:[0,1,2,3],at:['A','D','C','B'],rows:[
  shear([[3.75,3.75],[-6.25,-6.25],[5,0]],[[.5,3.75],[1.5,-6.25],[2,5]]),
  moment([[0,3.75],[3.75,-2.5],[-2.5,0,-.625]],[[1,3.75],[2,-2.5]])],note:'D 处剪力向下跳 10 kN，C 处向上跳 11.25 kN。CB 段的弯矩为抛物线。'},
 '8-9':{x:[0,2,8,10],at:['左端','A','B','右端'],rows:[
  shear([[-1,-1],[0,0],[1,1]],[[1,-1],[5,0],[9,1]]),
  moment([[0,-2],[-2,-2],[-2,0]],[[5,-2]])],note:'示例取每端 P = 1 kN。换成其他载荷时，图上所有纵坐标同比例变化。'},
 '8-15a':{x:[0,3,5],at:['A','C','B'],rows:[
  shear([[4,4],[4,0]],[[1.5,4]]),
  moment([[-16,-4],[-4,0,-1]],[[0,-16],[3,-4]])],note:'作图示例取 l = 5 m，a = 3 m，q = 2 kN/m。A 端的负弯矩绝对值最大。'},
 '8-15b':{x:[0,3,5],at:['A','B','C'],rows:[
  shear([[-4/3,-4/3],[4,0]],[[1.5,-4/3],[3,4]]),
  moment([[0,-4],[-4,0,-1]],[[3,-4]])],note:'作图示例取 l = 3 m，a = 2 m，q = 2 kN/m。B 点弯矩连续，剪力跳变。'},
 '8-15c':{x:[0,2,4],at:['A','跨中','B'],rows:[
  shear([[4,0],[0,-4]],[[0,4],[4,-4]]),
  moment([[0,4,3],[4,0,3]],[[2,4]])],note:'作图示例取 l = 4 m，q = 2 kN/m。静定梁的支座沉降不改变本题内力。'}
}
plots['8-15d']=plots['8-15c']
function fmt(v,plus=true){
 const s=+v.toFixed(3)
 return (s>0&&plus?'+':'')+String(s).replace('-','−')
}
function valueAt(x,p,r,side=1){
 let j=p.x.findIndex(t=>t>x||(t===x&&side<0))
 if(j===0||j===-1)return 0
 const [a,b,m]=r.values[j-1],t=(x-p.x[j-1])/(p.x[j]-p.x[j-1])
 return a+(b-a)*t+(m==null?0:4*(m-(a+b)/2)*t*(1-t))
}
function chart(id,cut=null){
 const p=plots[id],L=p.x.at(-1),X=v=>76+v/L*446,unit=(id[0]==='7'||p.abstract)?'x':'x (m)'
 let s=''
 p.rows.forEach((r,j)=>{
  const y=114+j*206,clr=j?teal:blue
  const max=Math.max(...r.values.flat().map(Math.abs)),Y=v=>y-58*v/max
  s+=label(16,y-84,r.symbol.replace('F_N','F<tspan font-size="14" dy="5">N</tspan><tspan dy="-5"> </tspan>').replace('F_S','F<tspan font-size="14" dy="5">S</tspan><tspan dy="-5"> </tspan>')+' ('+r.unit+')',clr,20,'start')+arrow(57,y,574,y,muted,1.7,10)+arrow(76,y+67,76,y-68,muted,1.7,10)
  p.x.forEach((v,i)=>{
   s+=line(X(v),y-66,X(v),y+66,muted,1,'3 6')+label(X(v),y+94,p.at[i]+((id[0]==='7'||p.abstract)?'':' · '+v),muted,id==='II-6'?14:17,i===0?'end':i===p.x.length-1?'start':'middle')
  })
  s+=label(578,y+22,unit,muted,17,'end')+label(56,y+6,'0',muted,17)
  r.values.forEach(([a,b,m],i)=>{
    const x0=X(p.x[i]),x1=X(p.x[i+1]),mid=(x0+x1)/2
    const segment=`M${x0} ${Y(a)}`+(m==null?`L${x1} ${Y(b)}`:`Q${mid} ${Y(2*m-(a+b)/2)} ${x1} ${Y(b)}`)
    s+=`<path d="${segment}L${x1} ${y}H${x0}Z" fill="${clr}" opacity=".11"/>`+path(segment,clr,3.5)+line(x0,Y(i?r.values[i-1][1]:0),x0,Y(a),clr,2.4)
    if(i===r.values.length-1)s+=line(x1,Y(b),x1,y,clr,2.4)
  })
  r.notes.forEach(([x,v])=>{s+=label(X(x),Y(v)+(v<0?21:-10),fmt(v),clr,20,x===0?'start':x===L?'end':'middle')})
  if(cut!=null){
    s+=line(X(cut),y-70,X(cut),y+68,red,2.5,'6 4')
    for(let d of [-1,1])s+=dot(X(cut),Y(valueAt(cut,p,r,d)),5,paper,red)
  }
 })
 return svg(p.rows.map(r=>r.symbol).join('、')+' 随截面位置变化的内力图',s,222+(p.rows.length-1)*206)
}
function cutReadout(id,v){
 const p=plots[id],i=p.x.indexOf(v),unit=id[0]==='7'||p.abstract?'':' m'
 let pos=(id[0]==='7'||p.abstract)?(i>=0?p.at[i]+' 处':p.at[Math.floor(v)]+' 到 '+p.at[Math.ceil(v)]+' 之间'):'x = '+fmt(v,false)+unit
 const result=p.rows.map(r=>{
  const l=fmt(valueAt(v,p,r,-1)),u=fmt(valueAt(v,p,r))
  return `<span>${r.symbol.replace(/F_(.)/,'F<sub>$1</sub>')} <b>${l===u?l:'左 '+l+' → 右 '+u}</b> ${r.unit}</span>`
 })
 return `<strong>${pos}</strong>${result.join('')}`
}
function plotUI(id){
 const p=plots[id],v=p.x[1]
 return `<div class="plot"><div id="chart">${chart(id,v)}</div><div class="readout">${cutReadout(id,v)}</div>
 <input type="range" min="0" max="${p.x.at(-1)}" value="${v}" step="0.01" aria-label="移动截面" data-plot="${id}">
 <div class="positions">${p.x.map((x,i)=>`<button data-x="${x}">${p.at[i]}</button>`).join('')}</div>
 <small>拖动滑块或点选截面。端点外侧按零标示。${p.note||''}</small></div>`
}

// 教材 8-15 演示。长度 m，力 kN，EI 为 kN·m²，输出 mm 与 mrad。
function elastic(k,x){
 const EI=20000,q=2
 let t,w
 if(k==='8-15a'){
  const l=5,a=3,b=l-a,u=Math.max(0,x-a)
  t=-q*b*((a+b/2)*x-x*x/2)-q*u**3/6
  w=-q*b*((a+b/2)*x*x/2-x**3/6)-q*u**4/24
 }else if(k==='8-15b'){
  const l=3,a=2,r=-q*a*a/(2*l),u=Math.max(0,x-l)
  t=r*(3*x*x-l*l)/6+(q*a-r)*u*u/2-q*u**3/6
  w=r*(x**3-l*l*x)/6+(q*a-r)*u**3/6-q*u**4/24
 }else{
  const l=4,delta=q*l/2/10000
  t=q*(6*l*x*x-4*x**3-l**3)/24-EI*delta/l
  w=q*(2*l*x**3-x**4-l**3*x)/24-EI*delta*x/l
 }
 return [w*1000/EI,t*1000/EI]
}
function elasticGraph(k,x){
 const p=plots[k],L=p.x.at(-1),X=v=>70+v*454/L
 const samples=Array.from({length:161},(_,i)=>L*i/160)
 let s=''
 for(const i of [0,1]){
  const y=114+208*i,c=i?teal:blue
  const max=Math.max(...samples.map(v=>Math.abs(elastic(k,v)[i]))),Y=v=>y-62*elastic(k,v)[i]/max
  s+=arrow(70,y,564,y,muted,1.8)+arrow(70,y+70,70,y-72,muted,1.8)+label(16,y-85,i?'θ (mrad)':'w (mm)',c,20,'start')+label(558,y-12,'x (m)',muted,17)+label(50,y+5,'0',muted,16)
  p.x.forEach((v,j)=>{s+=line(X(v),y-64,X(v),y+68,muted,1,'4 6')+label(X(v),y+87,p.at[j]+' · '+v,muted,18)})
  s+=path('M'+samples.map(v=>`${X(v)} ${Y(v)}`).join('L'),c,4)
  s+=line(X(x),y-70,X(x),y+70,red,2,'5 4')+dot(X(x),Y(x),6,paper,red)
 }
 return svg('梁的挠度与转角随截面位置的变化曲线',s,426)
}
function elasticValue(k,x){
 const [w,t]=elastic(k,x)
 return `<strong>x = ${fmt(x,false)} m</strong><span>w = ${fmt(w)} mm</span><span>θ = ${fmt(t)} mrad</span>`
}
function elasticUI(k){
 const p=plots[k],x=p.x[1]
 const param=['l = 5 m，a = 3 m','l = 3 m，a = 2 m','l = 4 m，k = 10 000 kN/m','l = 4 m，EA / l₁ = 10 000 kN/m'][mains.indexOf(k)]
 return `<div class="plot"><div id="chart">${elasticGraph(k,x)}</div><div class="readout">${elasticValue(k,x)}</div>
 <input type="range" min="0" max="${p.x.at(-1)}" value="${x}" step="0.01" aria-label="移动挠曲线截面" data-plot="${k}" data-elastic>
 <div class="positions">${p.x.map((v,i)=>`<button data-x="${v}">${p.at[i]}</button>`).join('')}</div>
 <small>示例取 ${param}，q = 2 kN/m，EI = 20 000 kN·m²。挠度向上为正，转角逆时针为正。拖动截面可读数。</small></div>`
}
