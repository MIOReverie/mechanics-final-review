
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const katex = require('./katex/katex.min.js')
const context = vm.createContext({assert,katex})
for (const name of ['problems','papers','figures','paper-figures','study']){
 vm.runInContext(fs.readFileSync(name+'.js','utf8'),context)
}
vm.runInContext(`(${validate.toString()})()`,context)
function validate(){
 const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`)
 assert.equal(ids.length,12)
 assert.equal(examIds.length,21)
 assert.equal(tests.length,36)
 const third=tests.slice(20,30)
 assert.ok(third.every(t=>t.options.join('')==='对错'))
 assert.equal(third.length*2+examIds.filter(k=>exams[k].page==='三').length*15,50)
 const beam5=plots['II-5'],[shear5,moment5]=beam5.rows
 const V=(x,d=1)=>valueAt(x,beam5,shear5,d),M=(x,d=1)=>valueAt(x,beam5,moment5,d)
 const ra=V(1)-V(1,-1),rb=-V(4,-1)
 near(ra+rb,6+10*2)
 near(6+5+3*rb-20*2,0)
 near(V(2),V(2,-1))
 near(M(1),-6)
 near(M(2,-1),13/3)
 near(M(2),-2/3)
 near(M(2)-M(2,-1),-5)
 near(V(2+31/30),0)
 near(M(2+31/30),841/180)
 near(M(4,-1),0)
 for (const t of tests) assert.ok(t.options[t.a]&&t.q&&t.why)
 for (const i of [...ids,...examIds]){
  for (const v of [0,1]){
   const s=problems[i]?figure(i,v):paperFigure(i,v)
   assert.ok(s.includes('<svg')&&!/NaN|undefined/.test(s))
  }
 }
 for(const p of [...Object.values(problems),...Object.values(exams),...lessons]){
  for(const s of [p.question,p.hint,...p.steps].filter(Boolean)){
   assert.equal((s.match(/\$/g)||[]).length%2,0)
   for(const e of s.matchAll(/\$([^$]+)\$|^@(.+)/g))katex.renderToString(e[1]||e[2],{throwOnError:true,strict:'ignore'})
  }
 }
 for(const [k,p] of Object.entries(plots)){
  for(const r of p.rows)assert.equal(p.x.length,r.values.length+1)
  if(p.rows.length<2)continue
  const [v,m]=p.rows
  for(let i=0;i<p.x.length-1;i++){
   for(const f of [.15,.45,.9]){
    const x=p.x[i]+(p.x[i+1]-p.x[i])*f,h=1e-5
    near((valueAt(x+h,p,m)-valueAt(x-h,p,m))/(2*h),valueAt(x,p,v))
    if(k.startsWith('8-15')){
     const dt=j=>(elastic(k,x+h)[j]-elastic(k,x-h)[j])/(2*h)
     near(dt(0),elastic(k,x)[1])
     near(dt(1)*20,valueAt(x,p,m))
    }
   }
  }
 }
 for(const k of ['8-15a','8-15b','8-15c','8-15d'])near(elastic(k,0)[0],0)
 near(elastic('8-15a',0)[1],0)
 near(elastic('8-15a',5)[0],-2*(3*625-4*5*27+81)/(24*20))
 near(elastic('8-15b',3)[0],0)
 near(elastic('8-15b',5)[0],-2*(8*3/6+16/8)/20)
 for(const k of ['8-15c','8-15d'])near(elastic(k,4)[0],-.4)
 near(1/.4/Math.sin(Math.PI/6)*.6,3)
 near(12000*200/1400*300/1500,342.85714,1e-4)
 near(15000*Math.hypot(.8,1.9)/.8/(Math.PI*100),123.04,.001)
 near(350/Math.sqrt(240),22.5924,.0001)
 near(4e6*16/(Math.PI*80**3),39.79,.01)
 near(4e6*32/(Math.PI*80**4*80000)*180000/Math.PI,.7124,.0001)
 near((9550*200/300*1000*32/(Math.PI*80000*(Math.PI/360000)))**.25,98.1734,.0001)
 near((3.75e6*1.5/160)**(1/3),32.7593,.0001)
 near(160*2*108000/2000/1000,17.28)
 near((20*2.4-16*.4-8)/1.6,21)
 near(32*(3e6*1000/100**4+1.2e6*500/40**4)/(80000*Math.PI),.03366,.00001)
 near(100000/(Math.PI*30**2/2),70.74,.01)
 near(5-Math.hypot(25,20),-27.016,.001)
 near(Math.PI*Math.sqrt(2e5/230),92.64,.001)
}
console.log('Content, math rendering, diagrams and mechanics checks passed.')
