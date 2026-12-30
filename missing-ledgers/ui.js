"use strict";
(()=>{
const $=id=>document.getElementById(id);
const labels={A:"Moss wins",B:"Clay wins",tie:"Tie",depends:"The winner depends on missing receipts"};
const names={A:"Moss",B:"Clay",tie:"Tie"};
let predict=true,shown=false,guess=null;
const get=()=>Ledger.compare(...["as","af","bs","bf"].map(x=>Number($(x).value)));
function limit(prefix){
 const s=$(prefix+"s"),f=$(prefix+"f");
 f.max=String(12-Number(s.value));
 if(Number(f.value)>Number(f.max))f.value=f.max;
}
function group(prefix,g){
 $(prefix+"so").textContent=String(g.s);
 $(prefix+"fo").textContent=String(g.f);
 $(prefix+"rate").textContent=`${g.s} delivered · ${g.f} failed · ${g.u} missing. Recorded-only rate: ${g.known?g.s+"/"+g.known+" ("+(100*g.s/g.known).toFixed(1)+"%)":"— no known receipts"}.`;
 $(prefix+"strip").innerHTML='<span class="yes">✓</span>'.repeat(g.s)+'<span class="no">×</span>'.repeat(g.f)+'<span class="unknown">?</span>'.repeat(g.u);
}
function render(){
 let r=get();group("a",r.A);group("b",r.B);
 $("question").hidden=!predict;$("answer").hidden=predict&&!shown;
 $("predict").textContent=predict?"Prediction mode on":"Prediction mode off";
 $("predict").setAttribute("aria-pressed",String(predict));
 if($("answer").hidden){for(const id of ["verdict","bounds","witness","count"] )$(id).textContent="";$("grid").innerHTML="";return;}
 let intro=guess===null?"":guess===r.kind?"Correct · ":"Not necessarily · ";
 $("verdict").textContent=intro+(r.kind==="depends"?labels.depends:r.kind==="tie"?"Always a tie":labels[r.kind]+" in every completion");
 $("bounds").textContent=`Moss: ${r.A.lo}–${r.A.hi} of 12. Clay: ${r.B.lo}–${r.B.hi} of 12.`;
 $("witness").textContent=Object.keys(r.witness).filter(k=>r.witness[k]!==null).map(k=>`${names[k]}: Moss ${r.witness[k][0]}, Clay ${r.witness[k][1]}`).join(" · ");
 $("count").textContent=`${r.counts.A} Moss-win / ${r.counts.B} Clay-win / ${r.counts.tie} tie pairs (${(r.A.u+1)*(r.B.u+1)} total).`;
 let h='<caption>Possible complete totals (rows: Moss; columns: Clay)</caption><thead><tr><th scope="col">Moss / Clay</th>';
 for(let b=r.B.lo;b<=r.B.hi;b++)h+='<th scope="col">'+b+'</th>';
 h+='</tr></thead><tbody>';
 for(let a=r.A.lo;a<=r.A.hi;a++){h+='<tr><th scope="row">'+a+'</th>';for(let b=r.B.lo;b<=r.B.hi;b++){let k=a>b?"A":a<b?"B":"tie";h+='<td class="'+k+'" aria-label="'+names[k]+'">'+(k==="tie"?"=":k==="A"?"M":"C")+'</td>';}h+='</tr>';}
 $("grid").innerHTML=h+'</tbody>';
}
function change(){limit("a");limit("b");guess=null;shown=false;render();}
function preset(v){$("as").value=String(v[0]);$("bs").value=String(v[2]);limit("a");limit("b");$("af").value=String(v[1]);$("bf").value=String(v[3]);change();}
for(const id of ["as","af","bs","bf"])$(id).addEventListener("input",change);
for(const [id,v] of Object.entries({reversal:[7,1,8,2],certain:[9,1,2,8],tie:[7,5,7,5],none:[0,0,0,0]}))$(id).addEventListener("click",()=>preset(v));
for(const [id,k] of Object.entries({guessA:"A",guessB:"B",guessTie:"tie",guessDepends:"depends",reveal:null}))$(id).addEventListener("click",()=>{guess=k;shown=true;render();$("verdict").focus();});
$("predict").addEventListener("click",()=>{predict=!predict;change();});change();
})();
