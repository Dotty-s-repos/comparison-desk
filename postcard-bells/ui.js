"use strict";
(()=>{
const $=id=>document.getElementById(id),messages={A:"A ringing postcard is more often a star at Moss.",B:"A ringing postcard is more often a star at Clay.",tie:"Same fraction of rings represent star postcards.",undefined:"At least one booth has no rings: comparison undefined."};
let prediction=true,shown=false,guess=null;
function grid(r){return Object.entries({tp:"★",fp:"!",fn:"☆",tn:"·"}).map(([k,g])=>('<span class="'+k+'">'+g+'</span>').repeat(r[k])).join("")}
function ratio(r){return r.rings?r.tp+" of "+r.rings+" ringing cards are stars ("+(100*r.tp/r.rings).toFixed(1)+"%).":"No ringing cards · fraction undefined."}
function render(){
 let v=["a","b","h","f"].map(x=>Number($(x).value)),r=Bells.compare(...v);
 $("ao").textContent=String(v[0]*10);$("bo").textContent=String(v[1]*10);$("ho").textContent=v[2]*10+"%";$("fo").textContent=v[3]*10+"%";
 $("aknown").textContent=r.A.yes+" stars and "+r.A.no+" plain cards.";
 $("bknown").textContent=r.B.yes+" stars and "+r.B.no+" plain cards.";
 $("question").hidden=!prediction;$("answer").hidden=prediction&&!shown;$("predict").textContent=prediction?"Prediction mode on":"Prediction mode off";$("predict").setAttribute("aria-pressed",String(prediction));
 if($("answer").hidden){for(let id of ["verdict","explain","aratio","bratio"])$(id).textContent="";for(let id of ["agrid","bgrid","rows"])$(id).innerHTML="";return;}
 $("verdict").textContent=(guess===null?"":guess===r.kind?"Correct · ":"Not quite · ")+messages[r.kind];
 $("explain").textContent="Both booths ring on "+v[2]*10+"% of star cards and "+v[3]*10+"% of plain cards. Different numbers of star cards can change the mix of ringing cards.";
 $("agrid").innerHTML=grid(r.A);$("bgrid").innerHTML=grid(r.B);
 $("aratio").textContent=ratio(r.A);$("bratio").textContent=ratio(r.B);
 $("rows").innerHTML=Object.entries({tp:"Star rings",fp:"Plain rings",fn:"Silent stars",tn:"Silent plain cards"}).map(([k,label])=>"<tr><th scope=\"row\">"+label+"</th><td>"+r.A[k]+"</td><td>"+r.B[k]+"</td></tr>").join("");
}
function change(){shown=false;guess=null;render();}
for(let id of ["a","b","h","f"])$(id).addEventListener("input",change);
for(let [id,vals] of Object.entries({default:[1,5,9,1],same:[5,5,9,1],perfect:[1,5,9,0],silent:[1,5,0,0]}))$(id).addEventListener("click",()=>{["a","b","h","f"].forEach((k,i)=>$(k).value=String(vals[i]));change();});
for(let [id,k] of Object.entries({guessA:"A",guessB:"B",guessTie:"tie",guessUndefined:"undefined",reveal:null}))$(id).addEventListener("click",()=>{shown=true;guess=k;render();$("verdict").focus();});
$("predict").addEventListener("click",()=>{prediction=!prediction;change()});change();
})();
