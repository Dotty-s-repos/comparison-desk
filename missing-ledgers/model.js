"use strict";
const Ledger=(()=>{
  const N=12;
  const valid=(s,f)=>Number.isInteger(s)&&Number.isInteger(f)&&s>=0&&f>=0&&s+f<=N;
  function group(s,f){
    if(!valid(s,f))throw RangeError("A ledger must have at most twelve known receipts.");
    return {s,f,u:N-s-f,known:s+f,lo:s,hi:N-f};
  }
  function compare(as,af,bs,bf){
    const A=group(as,af),B=group(bs,bf);
    const possible={A:A.hi>B.lo,B:B.hi>A.lo,tie:Math.max(A.lo,B.lo)<=Math.min(A.hi,B.hi)};
    const kind=possible.A&&!possible.B&&!possible.tie?"A":possible.B&&!possible.A&&!possible.tie?"B":possible.tie&&!possible.A&&!possible.B?"tie":"depends";
    const counts={A:0,B:0,tie:0},witness={A:null,B:null,tie:null};
    for(let a=A.lo;a<=A.hi;a++)for(let b=B.lo;b<=B.hi;b++){
      const k=a>b?"A":a<b?"B":"tie";counts[k]++;
      if(witness[k]===null)witness[k]=[a,b];
    }
    return {A,B,possible,kind,counts,witness};
  }
  return {N,group,compare};
})();
if(typeof module!=="undefined")module.exports=Ledger;
