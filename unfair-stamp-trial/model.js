"use strict";
const Stamp=(()=>{
  const valid=x=>Number.isInteger(x)&&x>=0&&x<=10;
  function trial(a,b){
    if(!valid(a)||!valid(b)) throw RangeError("Choose 0–10 thin batches");
    const build=(n,p,q)=>({thin:{n:n*10,good:n*p},thick:{n:(10-n)*10,good:(10-n)*q},good:n*p+(10-n)*q});
    const A=build(a,9,6),B=build(b,8,5);
    return {A,B,winner:A.good>B.good?"A":A.good<B.good?"B":"tie"};
  }
  function matched(n){return trial(n,n)}
  return {trial,matched};
})();
if(typeof module!=="undefined")module.exports=Stamp;
