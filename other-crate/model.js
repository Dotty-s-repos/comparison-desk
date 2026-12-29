"use strict";
const Crate=(()=>{
 const items=[{name:"Moon lantern",cost:6,score:9,why:"Lights the painted sky."},{name:"Rain curtain",cost:6,score:9,why:"Makes the rain visible."},{name:"Painted reeds",cost:4,score:6,why:"Frames the pond."},{name:"Paper boats",cost:4,score:6,why:"Fills the water scene."},{name:"Wind ribbon",cost:3,score:5,why:"Shows the breeze."},{name:"Door bell",cost:2,score:2,why:"Marks the scene change."}];
 function sums(mask){if(!Number.isInteger(mask)||mask<0||mask>=2**items.length)throw RangeError("Invalid crate");let cost=0,score=0;for(let i=0;i<items.length;i++)if(mask&(1<<i)){cost+=items[i].cost;score+=items[i].score}return {mask,cost,score}}
 const all=Array.from({length:2**items.length},(_,i)=>sums(i));
 function inspect(cap,mask){
  if(!Number.isInteger(cap)||cap<0||cap>25)throw RangeError("Invalid budget");
  const selected=sums(mask),valid=selected.cost<=cap;
  const feasible=all.filter(x=>x.cost<=cap);
  const maximum=Math.max(...feasible.map(x=>x.score));
  const best=feasible.filter(x=>x.score===maximum).map(x=>x.mask);
  const others=feasible.filter(x=>x.mask!==mask);
  const alternativeScore=others.length?Math.max(...others.map(x=>x.score)):null;
  const alternatives=others.filter(x=>x.score===alternativeScore).map(x=>x.mask);
  const single=items.map((x,i)=>({...x,i})).filter(x=>!(mask&(1<<x.i))&&(valid&&x.cost<=cap-selected.cost)).sort((a,b)=>b.score-a.score||a.i-b.i);
  const addScore=single.length?single[0].score:null;
  return {selected,valid,feasible:feasible.length,maximum,best,alternativeScore,alternatives,regret:valid?maximum-selected.score:null,addScore,additions:single.filter(x=>x.score===addScore).map(x=>x.i)};
 }
 return {items,sums,inspect,all};
})();if(typeof module!=="undefined")module.exports=Crate;
