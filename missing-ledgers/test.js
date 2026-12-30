"use strict";
const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),L=require("./model");
const rows=JSON.parse(fs.readFileSync("oracle.json","utf8"));let model=0,ui=0;
function eq(a,b){assert.deepEqual(a,b);model++}function uq(a,b){assert.deepEqual(a,b);ui++}
const counts={A:0,B:0,tie:0,depends:0};
for(const [a,af,b,bf,kind,cs,ws] of rows){
 const r=L.compare(a,af,b,bf);eq(r.kind,kind);eq(Object.values(r.counts),cs);eq(Object.values(r.witness),ws);
 eq(Object.values(r.possible),cs.map(x=>x>0));eq(cs.reduce((x,y)=>x+y),(r.A.u+1)*(r.B.u+1));
 eq(r.A.lo,a);eq(r.A.hi,12-af);eq(r.B.lo,b);eq(r.B.hi,12-bf);counts[kind]++;
}
eq(counts,{A:1365,B:1365,tie:13,depends:5538});
for(const bad of [-1,13,2.5,"3",NaN,Infinity,null]){
 assert.throws(()=>L.group(bad,0));assert.throws(()=>L.group(0,bad));model+=2;
}
assert.throws(()=>L.group(7,6));model++;
const html=fs.readFileSync("desk.html","utf8"),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);eq(new Set(ids).size,ids.length);
let focus=null;
function make(id){let val=String({as:7,af:1,bs:8,bf:2}[id]??0),max=String({as:12,af:5,bs:12,bf:4}[id]??12);
 return {id,hidden:false,attrs:{},events:{},textContent:"",innerHTML:"",get value(){return val},set value(v){val=String(Math.max(0,Math.min(+v,+max)))},get max(){return max},set max(v){max=String(v);val=String(Math.min(+val,+max))},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f},focus(){focus=id}};
}
const elements=Object.fromEntries(ids.map(id=>[id,make(id)]));
const cx=vm.createContext({document:{getElementById:id=>{assert.ok(elements[id],id);return elements[id]}}});
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);eq(scripts.length,2);
for(const script of scripts)vm.runInContext(script,cx);
const click=id=>elements[id].events.click(),input=(id,v)=>{elements[id].value=v;elements[id].events.input()};
function set(a,af,b,bf){input("as",a);input("bs",b);input("af",af);input("bf",bf)}
const value=id=>Number(elements[id].value);
uq(elements.answer.hidden,true);uq(elements.predict.attrs["aria-pressed"],"true");
for(const [a,af,b,bf,kind,cs] of rows){
 set(a,af,b,bf);
 uq([value("as"),value("af"),value("bs"),value("bf")],[a,af,b,bf]);
 uq(elements.answer.hidden,true);uq(elements.grid.innerHTML,"");uq(elements.verdict.textContent,"");
 uq((elements.astrip.innerHTML.match(/<span/g)||[]).length,12);
 uq((elements.bstrip.innerHTML.match(/<span/g)||[]).length,12);
 uq(elements.arate.textContent.includes("— no known receipts"),a+af===0);
 uq(elements.brate.textContent.includes("— no known receipts"),b+bf===0);
 click({A:"guessA",B:"guessB",tie:"guessTie",depends:"guessDepends"}[kind]);
 uq(elements.answer.hidden,false);uq(elements.verdict.textContent.startsWith("Correct · "),true);
 uq(focus,"verdict");for(let i=0;i<3;i++)uq((elements.grid.innerHTML.match(new RegExp('<td class="'+["A","B","tie"][i]+'"',"g"))||[]).length,cs[i]);
 uq(elements.bounds.textContent,`Moss: ${a}–${12-af} of 12. Clay: ${b}–${12-bf} of 12.`);
}
for(const id of ["reversal","certain","tie","none","tie","reversal","certain","none"]){
 click(id);let v={reversal:[7,1,8,2],certain:[9,1,2,8],tie:[7,5,7,5],none:[0,0,0,0]}[id];
 uq(["as","af","bs","bf"].map(value),v);uq(elements.answer.hidden,true);
 click("reveal");uq(elements.answer.hidden,false);
}
click("predict");uq(elements.question.hidden,true);uq(elements.answer.hidden,false);
click("certain");uq(elements.verdict.textContent,"Moss wins in every completion");
click("predict");uq(elements.answer.hidden,true);uq(elements.question.hidden,false);
click("tie");click("guessA");uq(elements.verdict.textContent.startsWith("Not necessarily"),true);
set(0,12,0,12);input("as",12);uq(value("af"),0);uq(elements.answer.hidden,true);
console.log({model,ui,fixtures:rows.length,counts});
