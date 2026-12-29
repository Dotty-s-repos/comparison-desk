"use strict";
const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),S=require("./model.js");
let model=0,ui=0;
function eq(a,b){assert.deepEqual(a,b);model++}
const rows=JSON.parse(fs.readFileSync("oracle.json","utf8")),count={A:0,B:0,tie:0};
for(const [a,b,r] of rows){
 eq(S.trial(a,b),r);count[r.winner]++;
 eq(r.A.thin.n+r.A.thick.n,100);eq(r.B.thin.n+r.B.thick.n,100);
 eq(r.A.thin.good+r.A.thick.good,r.A.good);eq(r.B.thin.good+r.B.thick.good,r.B.good);
 if(a===b){eq(S.matched(a),r);eq(r.A.good-r.B.good,10)}
 if(a>0&&b>0)eq(r.A.thin.good*r.B.thin.n>r.B.thin.good*r.A.thin.n,true);
 if(a<10&&b<10)eq(r.A.thick.good*r.B.thick.n>r.B.thick.good*r.A.thick.n,true);
}
eq(count,{A:93,B:28,tie:0});
for(const bad of [-1,11,0.5,"1",null,NaN]){assert.throws(()=>S.trial(bad,1));assert.throws(()=>S.trial(1,bad));model+=2}
const html=fs.readFileSync("desk.html","utf8");
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);eq(new Set(ids).size,ids.length);
const elements=Object.fromEntries(ids.map(id=>[id,{id,value:({a:1,b:9,m:5})[id],hidden:false,style:{},attrs:{},events:{},textContent:"",innerHTML:"",setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f},focus(){focused=id}}]));
let focused=null;
const cx=vm.createContext({document:{getElementById:id=>{assert.ok(elements[id],id);return elements[id]}}});
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
eq(scripts.length,2);
for(const script of scripts)vm.runInContext(script,cx);
function click(id){elements[id].events.click()}
function input(id,v){elements[id].value=v;elements[id].events.input()}
function check(a,b){assert.deepEqual(a,b);ui++}
check(elements.answer.hidden,true);check(elements.landscape.hidden,true);check(elements.pooled.textContent,"");
for(const [a,b,r] of rows){
 input("a",a);input("b",b);
 check(elements.answer.hidden,true);check(elements.map.textContent,"");
 const chosen=r.winner==="A"?"guessA":"guessB";
 click(chosen);
 check(elements.answer.hidden,false);check(elements.landscape.hidden,false);check(elements.pooled.textContent.startsWith("Correct ·"),true);
 check(elements.atotal.textContent,r.A.good+"%");check(elements.btotal.textContent,r.B.good+"%");
 check(elements.abar.style.width,r.A.good+"%");check(elements.bbar.style.width,r.B.good+"%");
 check((elements.map.innerHTML.match(/aria-current="true"/g)||[]).length,1);
 check((elements.map.innerHTML.match(/class="winB(?: here)?"/g)||[]).length,28);
 check((elements.map.innerHTML.match(/class="winA(?: here)?"/g)||[]).length,93);
 check(focused,"pooled");check(elements.groups.innerHTML.includes("— no impressions"),a===0||a===10||b===0||b===10);
 input("a",a);click("guessTie");check(elements.pooled.textContent.startsWith("Not this time"),true);
}
for(let m=0;m<=10;m++){input("m",m);check(elements.matched.textContent.includes("Moss "+S.matched(m).A.good+" / 100"),true);check(elements.matched.textContent.includes("10 percentage points"),true)}
click("predict");check(elements.question.hidden,true);check(elements.predict.attrs["aria-pressed"],"false");
click("reversal");check(elements.atotal.textContent,"63%");check(elements.btotal.textContent,"77%");
click("swapped");check(elements.a.value,9);check(elements.b.value,1);check(elements.atotal.textContent,"87%");check(elements.btotal.textContent,"53%");
click("balanced");check(elements.atotal.textContent,"75%");check(elements.btotal.textContent,"65%");
click("empty");check(elements.groups.innerHTML.includes("— no impressions"),true);check(elements.atotal.textContent,"60%");check(elements.btotal.textContent,"80%");
click("predict");check(elements.answer.hidden,true);check(elements.predict.attrs["aria-pressed"],"true");
console.log({model,ui,count});
