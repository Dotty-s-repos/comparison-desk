"use strict";const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),C=require("./model.js");
let model=0,ui=0;function eq(a,b){assert.deepEqual(a,b);model++}function check(a,b){assert.deepEqual(a,b);ui++}
const rows=JSON.parse(fs.readFileSync("oracle.json","utf8"));
for(const [cap,m,r] of rows){eq(C.inspect(cap,m),r);eq(r.best.every(k=>C.sums(k).cost<=cap),true);eq(r.alternatives.every(k=>k!==m&&C.sums(k).cost<=cap),true)}
eq(C.inspect(10,5).best,[5,6,9,10]);eq(C.inspect(10,17).regret,1);eq(C.inspect(0,0).alternativeScore,null);
for(const v of [-1,26,1.2,"10",null]){assert.throws(()=>C.inspect(v,0));model++}
for(const v of [-1,64,1.2,"10",null]){assert.throws(()=>C.inspect(10,v));model++}
const html=fs.readFileSync("desk.html","utf8"),ids=[...html.split("<script>")[0].matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]).concat(Array.from({length:6},(_,i)=>"prop"+i));
eq(new Set(ids).size,ids.length);
const es=Object.fromEntries(ids.map(id=>[id,{id,value:id==="cap"?10:undefined,checked:false,hidden:false,textContent:"",innerHTML:"",className:"",attrs:{},events:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f}}]));
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);eq(scripts.length,2);
const cx=vm.createContext({document:{getElementById:id=>{assert.ok(es[id],id);return es[id]}}});for(const s of scripts)vm.runInContext(s,cx);
let current=5;
function click(id){es[id].events.click()}
function choose(m){for(let i=0;i<6;i++)if((current^m)&(1<<i)){es["prop"+i].events.change()}current=m}
check(es.answer.hidden,true);
for(const [cap,m,r] of rows){es.cap.value=cap;es.cap.events.input();choose(m);check(es.answer.hidden,true);check(es.tableBody.textContent,"");check(es.total.textContent.includes(r.selected.cost+" / "+cap+" tokens · "+r.selected.score+" points"),true);
 click("reveal");check(es.answer.hidden,false);check(es.allPanel.hidden,false);check(es.count.textContent.startsWith(r.feasible+" of 64"),true);check(es.summary.textContent,r.alternativeScore===null?"No other feasible crate.":"Best other bundle: "+r.alternativeScore+" points");check((es.tableBody.innerHTML.match(/<tr class=/g)||[]).length,64);check((es.alternatives.innerHTML.match(/class="bundle"/g)||[]).length,r.alternatives.length);check(es.loss.textContent.includes(r.valid?"Gap to maximum: "+r.regret:"does not fit"),true);check(es.single.textContent.includes(!r.valid?"Not applicable":r.addScore===null?"No single prop":"+ "+r.addScore)||es.single.textContent.includes("+"+r.addScore+" points"),true);
}
click("tie");current=5;check(es.cap.value,10);check(es.answer.hidden,true);click("reveal");check(es.loss.textContent.includes("4 equally best"),true);click("miss");current=17;click("reveal");check(es.loss.textContent.includes("Gap to maximum: 1"),true);click("empty");current=0;es.cap.value=0;es.cap.events.input();click("reveal");check(es.summary.textContent,"No other feasible crate.");click("reveal");check(es.answer.hidden,true);
console.log({model,ui,fixtures:rows.length});
