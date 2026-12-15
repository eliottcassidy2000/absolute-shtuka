'use strict';
const assert=require('node:assert/strict');let checks=0;const ck=x=>{assert(x);checks++};
const I=[1n,0n,0n,1n],P=[0n,1n,1n,0n],Z=[1n,0n,0n,-1n];
let M=2n**38n;
const mm=x=>(x%M+M)%M;
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(mm);
const eq=(a,b,n)=>a.every((x,i)=>(x-b[i])%(2n**BigInt(n))===0n);
const scale=(a,c)=>a.map(x=>mm(x*c));
const sign=(g,h)=>((g>>1)&(h&1))?-1n:1n;
function rec(a){let x=1n;for(let i=0;i<7;i++)x=mm(x*(2n-a*x));return x}
function inv([a,b,c,d]){return scale([d,-b,-c,a],rec(a*d-b*c))}
for(let seed=1;seed<=80;seed++){
 M=2n**38n;
 let T=Array.from({length:4},(_,g)=>mul(g&1?P:I,g&2?Z:I).map((x,i)=>
  mm(x+((g!==0 && ((i===1||i===2)==Boolean(g&1)))?2n**7n*BigInt((seed*11+g*7+i*15)%19):0n))));
 let n=7, cap=38;
 for(let j=0;j<3;j++){
  for(let g=0;g<4;g++){
   ck(eq(mul(mul(Z,T[g]),Z),scale(T[g],g&1?-1n:1n),cap));
   for(let h=0;h<4;h++)ck(eq(mul(T[g],T[h]),scale(T[g^h],sign(g,h)),n));
  }
  const U=T.map((_,g)=>{
   const sum=[0n,0n,0n,0n];
   for(let h=0;h<4;h++)scale(mul(T[g^h],inv(T[h])),sign(g,h)).forEach((a,i)=>sum[i]+=a);
   ck(sum.every(x=>x%4n===0n));return sum.map(x=>x/4n);
  });
  cap-=2;M/=4n; n=Math.min(2*n-4,cap);
  for(let g=0;g<4;g++)ck(eq(T[g],U[g],5));
  T=U;
 }
 for(let g=0;g<4;g++)for(let h=0;h<4;h++)ck(eq(mul(T[g],T[h]),scale(T[g^h],sign(g,h)),n));
}
console.log(checks+' exact finite checks');
