"use strict";
const $=id=>document.getElementById(id);
let prediction=true, guess=null;
const result=one=>one.n?one.good+"/"+one.n+" ("+(100*one.good/one.n).toFixed(0)+"%)":"— no impressions";
function render(){
 const a=+$("a").value,b=+$("b").value,m=+$("m").value,r=Stamp.trial(a,b),s=Stamp.matched(m);
 for(const [name,n] of [["a",a],["b",b]]){
   $(name+"n").textContent=n;
   $(name+"split").textContent=(n*10)+" thin · "+((10-n)*10)+" thick";
   $(name+"batches").innerHTML=Array.from({length:10},(_,i)=>'<span class="tile '+(i<n?"thin":"thick")+'">'+(i<n?"thin":"thick")+'</span>').join("");
 }
 $("groups").innerHTML=["thin","thick"].map(k=>'<tr><th scope="row">'+k+'</th><td>'+result(r.A[k])+'</td><td>'+result(r.B[k])+'</td></tr>').join("");
 $("predict").setAttribute("aria-pressed",String(prediction));
 const show=!prediction||guess!==null;
 $("question").hidden=show;
 $("answer").hidden=!show;
 $("landscape").hidden=!show;
 $("mn").textContent=m;
 $("matched").textContent="At this common mix: Moss "+s.A.good+" / 100 · Clay "+s.B.good+" / 100. Moss leads by "+(s.A.good-s.B.good)+" percentage points.";
 if(!show){
  for(const id of ["pooled","atotal","btotal","explain","map","census"])$(id).textContent="";
  $("abar").style.width="0%";$("bbar").style.width="0%";return;
 }
 const winner=r.winner==="A"?"Moss":r.winner==="B"?"Clay":"Neither";
 $("pooled").textContent=(guess===null?"":guess===r.winner?"Correct · ":"Not this time · ")+winner+" wins overall.";
 $("atotal").textContent=r.A.good+"%";$("btotal").textContent=r.B.good+"%";
 $("abar").style.width=r.A.good+"%";$("bbar").style.width=r.B.good+"%";
 $("explain").textContent=r.winner==="B"?"The aggregate reverses: Clay had more of the easier thin paper.":"Moss leads overall in this mix. Unequal paper mixes can still distort the size of its lead.";
 let tally={A:0,B:0,tie:0};
 let out='<thead><tr><th scope="col">A \\ B</th>'+Array.from({length:11},(_,i)=>'<th scope="col">'+i+'</th>').join("")+'</tr></thead><tbody>';
 for(let i=0;i<=10;i++){
  out+='<tr><th scope="row">'+i+'</th>';
  for(let j=0;j<=10;j++){
   const w=Stamp.trial(i,j).winner;tally[w]++;
   out+='<td class="win'+w+(a===i&&b===j?" here":"")+'"'+(a===i&&b===j?' aria-current="true"':'')+'>'+w+'</td>';
  }out+='</tr>';
 }
 $("map").innerHTML=out+"</tbody>";
 $("census").textContent="Moss wins "+tally.A+" mixes; Clay wins "+tally.B+"; tied "+tally.tie+". Equal paper mixes always favor Moss.";
}
function choose(a,b){$("a").value=a;$("b").value=b;guess=null;render()}
$("a").addEventListener("input",()=>{guess=null;render()});$("b").addEventListener("input",()=>{guess=null;render()});
$("m").addEventListener("input",render);
$("predict").addEventListener("click",()=>{prediction=!prediction;guess=null;render()});
$("reversal").addEventListener("click",()=>choose(1,9));$("balanced").addEventListener("click",()=>choose(5,5));
$("swapped").addEventListener("click",()=>choose(+$("b").value,+$("a").value));$("empty").addEventListener("click",()=>choose(0,10));
for(const [id,g] of [["guessA","A"],["guessB","B"],["guessTie","tie"]])$(id).addEventListener("click",()=>{guess=g;render();$("pooled").focus?.()});
$("pooled").setAttribute("tabindex","-1");
render();
