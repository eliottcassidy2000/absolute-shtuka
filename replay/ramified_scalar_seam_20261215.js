// node replay.js; no dependencies; exact finite residue checks
'use strict';
const assert=require('node:assert/strict');let checks=0;
function ok(b){assert(b);checks++}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let e=1;e<=48;e++)for(let j=0;j<e;j++){
 const g=gcd(e,j),m=e/g;
 for(const r of [m,2*m,3*m]){
  const a=Array.from({length:r},(_,t)=>(e-(t*j)%e)%e).sort((a,b)=>a-b);
  const b=Array.from({length:r},(_,t)=>Math.floor(t/(r/m))*g);
  ok(a.join()==b.join());ok(2*a.reduce((x,y)=>x+y,0)==r*(e-g));
  ok(r*j%e==0);
 }
}
for(const p of [2,3,5,7])for(let n=1;p**n<=125;n++){
 const k=p**n;
 // At depth k the cyclotomic ring is F_p[t]/t^k. With t=zeta-1,
 // theta(t)=t and kappa=1+t^(k-1) in this quotient.
 // At depth k-1 both are identity; no unit ratio can repair at depth k.
 const mod=x=>(x%p+p)%p;
 let row=[1];
 for(let j=0;j<k+1;j++){
  const a=Array(j+2).fill(0);
  row.forEach((c,i)=>{a[i]=mod(a[i]+c);a[i+1]=mod(a[i+1]+c)});
  row=a;
 }
 const theta=row.slice(0,k);theta[0]=mod(theta[0]-1);
 ok(theta.every((x,i)=>x===(i===1?1:0)));
 const kap=row.slice(1,k+1);
 ok(kap.every((x,i)=>x===(i===0||i===k-1?1:0)));
 for(let j=1;j<p;j++){
  // Every testing unit is detected by its nonzero constant coefficient.
  for(let c=1;c<p;c++)ok(mod(j*c)!==0);
 }
}
console.log(checks+' exact checks passed');
