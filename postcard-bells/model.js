"use strict";
const Bells=(()=>{
const valid=n=>Number.isInteger(n)&&n>=0&&n<=10;
function desk(stars,hit,falseRing){
 if(![stars,hit,falseRing].every(valid))throw RangeError("Use whole deciles from 0 to 10.");
 const yes=stars*10,no=100-yes,tp=stars*hit,fp=(10-stars)*falseRing,fn=yes-tp,tn=no-fp;
 return {yes,no,tp,fp,fn,tn,rings:tp+fp};
}
function compare(a,b,h,f){
 const A=desk(a,h,f),B=desk(b,h,f);
 const kind=!A.rings||!B.rings?"undefined":A.tp*B.rings>B.tp*A.rings?"A":A.tp*B.rings<B.tp*A.rings?"B":"tie";
 return {A,B,kind};
}
return {desk,compare};
})();
if(typeof module!=="undefined")module.exports=Bells;
