"use strict";const $=id=>document.getElementById(id);let mask=5,revealed=false;
const names=m=>Crate.items.filter((x,i)=>m&(1<<i)).map(x=>x.name).join(" + ")||"Empty crate";
$("items").innerHTML=Crate.items.map((x,i)=>'<label class="item"><input type="checkbox" id="prop'+i+'"><span><strong>'+x.name+'</strong><p>'+x.why+'</p></span><b>'+x.cost+' tokens<br>'+x.score+' points</b></label>').join("");
function render(){
 const cap=+$("cap").value,r=Crate.inspect(cap,mask),s=r.selected;
 $("capOut").textContent=cap;
 Crate.items.forEach((_,i)=>$("prop"+i).checked=!!(mask&(1<<i)));
 $("total").textContent=s.cost+" / "+cap+" tokens · "+s.score+" points · "+(r.valid?"fits":"over budget");
 $("total").className="stat "+(r.valid?"good":"warn");
 $("reveal").setAttribute("aria-pressed",String(revealed));$("reveal").textContent=revealed?"Hide alternatives":"Reveal alternatives";
 $("prediction").hidden=revealed;$("answer").hidden=!revealed;$("allPanel").hidden=!revealed;
 if(!revealed){for(const id of ["summary","loss","alternatives","single","count","tableBody"])$(id).textContent="";return}
 $("summary").textContent=r.alternativeScore===null?"No other feasible crate.":"Best other bundle: "+r.alternativeScore+" points";
 $("loss").textContent=!r.valid?"Your chosen crate does not fit, so comparison to a feasible choice is not a regret calculation.":"Maximum "+r.maximum+" points. Gap to maximum: "+r.regret+" points. "+(r.best.length>1?r.best.length+" equally best bundles.":"One best bundle.");
 $("alternatives").innerHTML=r.alternatives.map(m=>{const a=Crate.sums(m);return '<div class="bundle"><strong>'+names(m)+'</strong><br>'+a.cost+' tokens · '+a.score+' points</div>'}).join("")||'<p>None.</p>';
 $("single").textContent=!r.valid?"Not applicable (over budget).":r.additions.length?r.additions.map(i=>Crate.items[i].name).join(" or ")+" · +"+r.addScore+" points":"No single prop fits in the unused tokens.";
 $("count").textContent=r.feasible+" of 64 bundles fit the token limit. "+r.best.length+" attain "+r.maximum+" points.";
 $("tableBody").innerHTML=[...Crate.all].sort((a,b)=>b.score-a.score||a.cost-b.cost||a.mask-b.mask).map(x=>'<tr class="'+(x.mask===mask?'selected':x.cost>cap?'over':'')+'"><td>'+names(x.mask)+'</td><td>'+x.cost+'</td><td>'+x.score+'</td><td>'+(x.cost>cap?'Over budget':r.best.includes(x.mask)?'Best':'Fits')+(x.mask===mask?' · Your crate':'')+'</td></tr>').join("");
}
function choose(m,cap){if(cap!==undefined)$("cap").value=cap;mask=m;revealed=false;render()}
Crate.items.forEach((_,i)=>$("prop"+i).addEventListener("change",()=>{mask^=1<<i;revealed=false;render()}));
$("cap").addEventListener("input",()=>{revealed=false;render()});
$("empty").addEventListener("click",()=>choose(0));$("tie").addEventListener("click",()=>choose(5,10));$("miss").addEventListener("click",()=>choose(17,10));$("reveal").addEventListener("click",()=>{revealed=!revealed;render()});render();
