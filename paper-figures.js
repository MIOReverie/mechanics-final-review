
Object.assign(plots,{
 'II-1N':{x:[0,1,2,3],at:['左端','4 kN','6 kN','固定端'],rows:[flat('F_N','kN',[-2,2,-4])],abstract:true,note:'未给实际段长，等距示意。'},
 'II-1T':{x:[0,.3,.6,.9],at:['A','B','C','D'],rows:[row('T','kN·m',[[1,1],[3,3],[0,0]],[[.15,1],[.45,3],[.75,0]])]},
 'II-4':{x:[0,1,1.5],at:['A','B','C'],rows:[row('T','kN·m',[[3,3],[1.2,1.2]],[[.5,3],[1.25,1.2]])]},
 'II-5':{x:[0,1,2,4],at:['C','A','D','B'],rows:[
 shear([[-6,-6],[31/3,31/3],[31/3,-29/3]],[[.5,-6],[1.5,31/3],[4,-29/3]]),
 moment([[0,-6],[-6,13/3],[-2/3,0,14/3]],[[1,-6],[2,13/3],[2,-2/3],[2+31/30,841/180]])],note:'D 处按逆时针 5 kN·m 计算。弯矩线在 D 下降 5 kN·m。'},
 'II-6':{x:[0,.1,1.1,1.2],at:['A','C','D','B'],rows:[
 shear([[5,5],[0,0],[-5,-5]],[[.05,5],[.6,0],[1.15,-5]]),
 moment([[0,.5],[.5,.5],[.5,0]],[[.6,.5]])],note:'横轴按 m，两个加载点之间为纯弯曲段。'}
})
function fbd(id,f){
 const W=(x,y)=>arrow(x,y,x,y+65)+label(x+18,y+61,'W',blue)
 const hinge=(x,y)=>arrow(x,y,x+62,y,teal)+arrow(x,y,x,y-60,teal)+label(x+47,y+24,'X',teal,18)+label(x-15,y-55,'Y',teal,18)
 let s=''
 if(id==='F-1'){
  s=beam(130,152,480)+W(301,152)+label(112,177,'A')+label(501,156,'B')+label(286,137,'C')
  s+=f?hinge(130,152)+arrow(480,152,340,100,teal)+label(324,93,'T',teal):wall(130,103,170)+line(130,22,480,152)+dot(130,152)
 }
 if(id==='F-2'){
  s=beam(198,81,355,218)+W(273,147)+label(177,100,'A')+label(355,202,'B')
  s+=f?hinge(198,81)+arrow(355,218,460,218,teal)+label(483,223,'T',teal):line(165,76,230,76)+dot(198,81)+line(355,218,477,218)+wall(477,211,45)
 }
 if(id==='F-3'){
  const b=f?246:300,d=f?350:300
  s=path(`M98 202V89H${b}M${d} 89H502V202`,ink,6)+dot(b,89)+arrow(181,29,181,85)+label(198,34,'F',blue)+label(74,208,'A')+label(522,208,'D')+label(b,72,'B')
  s+=f?hinge(98,202)+dot(d,89)+line(d,89,502,202,muted,1,'4 4')+arrow(b,89,b-64,41,teal)+arrow(d,89,414,137,teal)+arrow(502,202,438,154,teal)+label(304,37,'B',teal):support(98,202)+support(502,202)
 }
 if(id==='F-4'){
  s=dot(295,129,91,'var(--soft)')+dot(295,129,2,ink)+arrow(295,129,295,194)+label(319,200,'W',blue)+arrow(295,129,427,37)+label(449,41,'F',blue)+label(274,122,'O')+label(388,194,'A')
  s+=f?arrow(295,285,295,220,teal,3)+arrow(370,180,313,141,teal)+label(264,261,'N₁',teal)+label(372,148,'N₂',teal):path("M132 220H370V180H471",ink,4)
 }
 if(id==='F-5'){
  s=path('M110 202L209 47L200 202Z',ink,3,'var(--soft)')+beam(405,45,391,201)+arrow(405,45,493,45)+label(516,53,'F',blue)+label(187,37,'D')+label(87,210,'E')+label(420,151,'C')+label(374,219,'B')
  s+=f?hinge(110,202)+arrow(391,201,465,201,teal)+arrow(391,201,391,241,teal)+label(480,206,'X',teal)+label(416,245,'Y',teal)+arrow(200,238,200,202,teal)+arrow(209,47,284,89,teal)+arrow(396,151,321,109,teal)+line(284,89,321,109,muted,1,'4 4'):beam(209,47,396,151)+support(110,202)+support(391,201)+support(200,202,true)+dot(209,47)+dot(396,151)
 }
 if(id==='F-6'){
  s=path('M269 55L355 141L269 227L183 141Z',ink,3,'var(--soft)')+W(269,141)+label(249,45,'A')+label(342,175,'B')
  s+=f?arrow(269,55,355,18,teal)+label(376,27,'T',teal)+arrow(355,141,280,141,teal)+arrow(355,141,355,66,teal)+label(327,124,'Bₓ',teal)+label(380,80,'Bᵧ',teal):line(269,55,380,7)+wall(380,119,226)+path('M355 141L380 128V154Z',ink,2,paper)+dot(355,141)
 }
 return svg(exams[id].name+(f?' 参考受力图':' 结构示意'),s,id==='F-4'&&f?300:255)
}
function paperFigure(id,f){
 if(id.startsWith('F-'))return fbd(id,f)
 let s='',h=230
 const at=(x,y,a)=>label(x,y,a)
 if(id==='I-1'||id==='I-5'||id==='II-5'){
  const a=id==='I-1',b=id==='I-5',A=a?62:181,B=a||b?419:538,X=a?538:b?538:62,xm=a?240:300,y=108
  s=beam(62,y,538)+arrow(X,42,X,y-4)+label(X,29,a?'10 kN':b?'20 kN':'6 kN',blue,19)
  s+=arc(xm,y,36,a)+label(xm,a?59:169,(a?'10':b?'8':'5')+' kN·m',blue,18)
  s+=f?reaction(A,y,'Aᵧ',a)+reaction(B,y,'Bᵧ',false,-13):support(A,y,!a&&!b)+support(B,y,a||b)
  s+=at(b?A+17:A-17,y-14,'A')+at(B+(a||b?20:17),y-14,'B')
  if(!a)s+=b?udl(62,A,y,'20 kN/m',52)+at(43,133,'C')+at(552,135,'D'):udl(300,B,y,'10 kN/m',56)+at(40,132,'C')+at(280,93,'D')
  const pts=a?[62,240,419,538]:b?[62,181,300,419,538]:[62,181,300,538]
  pts.slice(1).forEach((x,i)=>s+=dim(pts[i],x,206,b?'0.8 m':(!a&&i===2)?'2 m':'1 m'))
 }
 if(id==='I-2'){
  s=beam(98,124,502)+arrow(385,39,300,124)+label(418,32,'50 kN',blue)+at(373,112,'45°')+at(76,124,'A')+at(288,151,'C')+at(526,118,'B')+dim(98,300,200,'L / 2')+dim(300,502,200,'L / 2')
  s+=f?arrow(502,124,433,55,teal)+label(474,55,'N',teal)+arrow(98,124,98,51,teal)+arrow(98,124,196,124,teal)+label(76,46,'Aᵧ',teal)+label(186,107,'Aₓ',teal):support(98,124)+`<g transform="rotate(-45 502 124)">${support(502,124,true)}</g>`
 }
 if(id==='I-3'||id==='I-4'||id==='II-7'){
  const a=id==='I-3',b=id==='II-7'
  if(!a&&!b) {
   s=beam(135,45,135,205)+beam(135,45,492)+beam(354,125,492,45)+support(135,205)+support(354,125)+dot(135,45)+dot(492,45)+arc(135,112,37,false)+arc(421,91,36)
   s+=at(111,38,'A')+at(509,40,'B')+at(318,140,'C')+at(98,212,'O')+at(196,162,'M₁')+at(481,128,'M₂')+at(393,72,'30°')
   if(f)s+=arrow(135,45,212,45,teal)+arrow(492,45,410,45,teal)
   h=260
  }else if(a){
   s=beam(130,63,480)+arrow(480,15,480,60)+label(530,36,'50 kN',blue)+at(104,54,'A')+at(309,49,'B')+at(498,81,'D')+dim(130,305,276,'l')+dim(305,480,276,'l')
   s+=f?arrow(305,63,354,14,teal)+arrow(130,63,55,63,teal)+label(81,50,'Aₓ',teal)+label(368,26,'N',teal)+reaction(130,63,'Aᵧ',true):wall(130,145,222)+beam(130,238,305,63)+dot(130,63)+dot(305,63)+dot(130,238)+at(103,240,'C')+at(239,93,'45°')
   h=296
  }else{
   s=beam(67,178,327)+arrow(197,178,197,245)+label(250,237,'100 kN',blue,19)+at(48,170,'A')+at(347,185,'B')+dim(67,197,285,'2 m')+dim(197,327,285,'2 m')
   s+=f?arrow(327,178,214,113,teal)+arrow(67,178,138,178,teal)+reaction(67,178,'Aᵧ')+at(213,101,'N'):wall(67,107,190)+line(67,28,327,178,ink,4)+dot(67,28)+dot(67,178)+dot(327,178)+at(45,28,'C')+at(240,161,'30°')
   s+=path('M393 97h110v32H393ZM393 161h110v32H393ZM413 129h148v32H413Z',ink,2,'var(--soft)')+path('M441 74h24v142h-24Z',ink,2,paper)+label(472,254,'板厚各 40 mm',muted,18)+label(456,54,'Ø30',ink,18)
   if(f)s+=line(432,129,474,129,red,4)+line(432,161,474,161,red,4)+line(465,131,465,159,teal,5)
   h=308
  }
 }
 if(id==='II-1N'){
  s=path('M104 94H527V132H104Z',ink,2,paper)+wall(527,113,120)+arrow(27,113,104,113)+arrow(308,113,245,113)+arrow(321,113,386,113)
  s+=label(65,86,'2 kN',blue)+label(265,86,'4 kN',blue)+label(379,86,'6 kN',blue)
  if(f)s+=arrow(582,113,527,113,teal)+label(555,154,'4 kN',teal)
  h=197
 }
 if(id==='II-1T'||id==='II-4'){
  const a=id==='II-1T'
  s=a?beam(75,110,525)+wall(525,110)+dim(75,225,199,'300')+dim(225,375,199,'300')+dim(375,525,199,'300'):path('M72 85H366V99H517V121H366V135H72Z',ink,2.6,'var(--soft)')+wall(72,110,111)+dim(72,366,199,'1000')+dim(366,517,199,'500')+at(211,67,'Ø100')+at(438,91,'Ø40')
  ;(a?[75,225,375]:[366,517]).forEach((x,i)=>{
   const rev=a&&i===2,c=rev?red:blue
   s+=path(`M${x+9} ${rev?157:63}c-35 0 -35 ${rev?-94:94} 0 ${rev?-94:94}`,c,3)+tip(x+9,rev?63:157,rev?-16:16,c,13)+label(x,38,(a?[1,2,3]:[1.8,1.2])[i]+' kN·m',c,19)
  })
  if(f)s+=label(126,176,a?'反力偶为零':'反向 3 kN·m',teal,17)
 }
 if(id==='II-2'){
  s=path("M116 54H484V158H116ZM203 158V88H300V125H397V54",ink,3)+arrow(116,108,31,108)+arrow(484,108,569,108)+label(63,89,'F',blue)+label(536,89,'F',blue)+dim(203,300,204,'80')+dim(300,397,204,'80')+label(336,111,'30',muted,18)+label(300,30,'厚度 80 mm',muted,18)
  if(f)s+=line(300,88,300,125,teal,5)+line(300,125,397,125,red,5)+label(300,247,'红线为剪切面，绿线为挤压面',muted,18)
  h=f?264:228
 }
 if(id==='II-3'){
  s=beam(140,193,460)+beam(140,70,460)+beam(170,70,170,193)+beam(430,70,430,193)+path('M286 22h28v117h-28ZM251 139h98v54h-98Z',ink,2.5,'var(--soft)')+label(373,43,'Ø40',muted)
  if(f)s+=arrow(170,70,170,132,teal)+arrow(430,70,430,132,teal)+arrow(300,70,300,12,blue,4,16)+label(221,117,'75 kN',teal,18)+label(486,117,'75 kN',teal,18)+label(232,36,'150 kN',blue,18)
  else s+=label(126,146,'立柱',muted,18)+label(476,146,'立柱',muted,18)+label(300,172,'工件')
 }
 if(id==='II-6'){
  s=beam(58,108,542)+arrow(153,54,153,104)+arrow(447,54,447,104)+label(153,39,'5 kN',blue)+label(447,39,'5 kN',blue)+dim(58,153,195,'100')+dim(153,447,195,'1000')+dim(447,542,195,'100')
  s+=f?reaction(58,108,'5 kN')+reaction(542,108,'5 kN',false,-14):support(58,108)+support(542,108,true)
 }
 if(id==='III-1'){
  s=path("M244 93H356V205H244Z",ink,2.5,'var(--soft)')+arrow(300,93,300,21)+arrow(300,205,300,277)+arrow(146,149,244,149)+arrow(454,149,356,149)
  s+=arrow(346,84,252,84,red)+arrow(252,214,346,214,red)+arrow(235,195,235,101,red)+arrow(365,101,365,195,red)
  s+=label(333,32,'30',blue)+label(414,132,'20',blue)+label(395,185,'20',red)
  if(f)s+=line(171,194,429,104,teal,2.5,'7 5')+line(263,43,337,255,teal,2.5,'7 5')+label(165,222,'σ₃ 法线',teal,18)+label(217,51,'σ₁ 法线',teal,18)
  h=293
 }
 if(id==='III-2'){
  const X=x=>78+3*x,Y=y=>255-y*.72
  s=arrow(78,255,567,255,ink)+arrow(78,255,78,15,ink)+label(561,279,'λ')+label(145,26,'σcr (MPa)',ink,19)
  if(f){
   let d=`M78 ${Y(274)}H${X(52.29)}L${X(92.64)} ${Y(230)}`
   for(let x=93;x<=150;x++)d+=`L${X(x)} ${Y(Math.PI**2*200000/x**2)}`
   for(const [x,y] of [[52.29,274],[92.64,230],[150,87.73]]){
    s+=line(X(x),Y(y),X(x),255,muted,1.4,'4 5')+line(78,Y(y),X(x),Y(y),muted,1.4,'4 5')+label(X(x),282,x,muted,18)+label(43,Y(y)+6,y,muted,18)
   }
   s+=path(d,blue,4)
  }else s+=label(169,115,'短杆',muted)+label(311,115,'中柔度杆',muted)+label(472,115,'细长杆',muted)+label(79,280,'0',muted)+label(517,280,'150',muted)
  h=302
 }
 return svg(exams[id].name+(f?' 分析图':' 示意图'),s,h)
}
