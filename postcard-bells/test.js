"use strict";
const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),B=require("./model");
const rows=JSON.parse(fs.readFileSync("oracle.json","utf8"));let model=0,ui=0;
function eq(a,b){assert.deepEqual(a,b);model++}function uq(a,b){assert.deepEqual(a,b);ui++}
const tally={undefined:0,tie:0,A:0,B:0};
for(const [a,b,h,f,A,C,k] of rows){
 let r=B.compare(a,b,h,f);eq(r.kind,k);
 for(let [got,want,s] of [[r.A,A,a],[r.B,C,b]]){
  eq([got.tp,got.fp,got.fn,got.tn],want);eq(got.yes,10*s);eq(got.no,100-10*s);
  eq(got.rings,want[0]+want[1]);eq(got.tp+got.fn+got.fp+got.tn,100);
 }
 if(a===b)eq(k==="tie"||k==="undefined",true);
 tally[k]++;
}
eq(tally,{undefined:541,tie:3100,A:5500,B:5500});
for(const bad of [-1,11,0.5,NaN,Infinity,"1",null]){
 for(let i=0;i<3;i++){let a=[5,5,5];a[i]=bad;assert.throws(()=>B.desk(...a));model++;}
}
const html=fs.readFileSync("desk.html","utf8");
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);eq(new Set(ids).size,ids.length);
let focused=null;
const E=Object.fromEntries(ids.map(id=>[id,{id,value:String({a:1,b:5,h:9,f:1}[id]??0),hidden:false,textContent:"",innerHTML:"",attrs:{},events:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f},focus(){focused=id}}]));
let cx=vm.createContext({document:{getElementById:id=>{assert.ok(E[id],id);return E[id]}}});
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);eq(scripts.length,2);
for(const s of scripts)vm.runInContext(s,cx);
const click=id=>E[id].events.click(),input=(id,v)=>{E[id].value=String(v);E[id].events.input()};
uq(E.answer.hidden,true);uq(E.predict.attrs["aria-pressed"],"true");
for(const [a,b,h,f,A,C,k] of rows){
 for(const [id,v] of Object.entries({a,b,h,f}))input(id,v);
 uq(E.answer.hidden,true);uq(E.agrid.innerHTML,"");uq(E.aratio.textContent,"");
 click({A:"guessA",B:"guessB",tie:"guessTie",undefined:"guessUndefined"}[k]);
 uq(E.answer.hidden,false);uq(E.verdict.textContent.startsWith("Correct ·"),true);uq(focused,"verdict");
 for(const [prefix,want] of [["a",A],["b",C]]){
  for(const [i,key] of ["tp","fp","fn","tn"].entries())uq((E[prefix+"grid"].innerHTML.match(new RegExp('class="'+key+'"','g'))||[]).length,want[i]);
  const n=want[0]+want[1];uq(E[prefix+"ratio"].textContent,n?want[0]+" of "+n+" ringing cards are stars ("+(100*want[0]/n).toFixed(1)+"%).":"No ringing cards · fraction undefined.");
 }
}
click("default");click("reveal");uq(E.aratio.textContent,"9 of 18 ringing cards are stars (50.0%).");uq(E.bratio.textContent,"45 of 50 ringing cards are stars (90.0%).");
click("silent");click("guessTie");uq(E.verdict.textContent.startsWith("Not quite ·"),true);uq(E.aratio.textContent,"No ringing cards · fraction undefined.");
click("predict");uq(E.answer.hidden,false);uq(E.question.hidden,true);
click("same");uq(E.verdict.textContent,"Same fraction of rings represent star postcards.");
click("perfect");uq(E.aratio.textContent,"9 of 9 ringing cards are stars (100.0%).");uq(E.bratio.textContent,"45 of 45 ringing cards are stars (100.0%).");
click("predict");uq(E.answer.hidden,true);uq(E.question.hidden,false);
console.log({model,ui,fixtures:rows.length,tally});
