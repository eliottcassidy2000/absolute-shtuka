'use strict';
const assert=require('node:assert/strict');let checks=0;const ck=x=>{assert(x);checks++};
const pc=x=>{let s=0;while(x){x&=x-1;s++}return s};
const sp=(S,v)=>new Set([...S,...[...S].map(w=>w^v)]);
for(let n=1;n<=5;n++){
 const cols=new Map([['0',new Set([0])]]);
 for(let a=1;a<1<<n;a++)for(const S of [...cols.values()]){
  const R=sp(S,a),key=[...R].sort((a,b)=>a-b).join(',');
  cols.set(key,R);
 }
 const sub=[...cols.values()], rot=x=>((x<<1)&((1<<n)-1))|(x>>(n-1));
 const d=(A,B)=>Math.log2(A.size*B.size/[...A].filter(x=>B.has(x)).length**2);
 for(const U of sub){
  let V=U, orb=[];
  for(let j=0;j<n;j++){orb.push(V);V=new Set([...V].map(rot))}
  let lo=Infinity, J=new Set([0]);const f=W=>orb.reduce((s,V)=>s+d(W,V),0);
  for(const W of sub){const z=f(W); if(z<lo){lo=z;J=W}else if(z===lo){for(const v of W)J=sp(J,v)}}
  ck([...J].every(x=>J.has(rot(x))));ck(f(J)===lo);ck(n*d(U,J)<= f(U));
 }
}
const mult=(a,b)=>{let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7}return x};
const vecmul=(v,a)=>mult(v&3,a)|(mult(v>>2,a)<<2);
const frob=v=>mult(v&3,v&3)|(mult(v>>2,v>>2)<<2);
const span=vs=>vs.reduce((S,v)=>{let T=new Set;for(const x of S)for(let a=0;a<4;a++)T.add(x^vecmul(v,a));return T},new Set([0]));
const component=(v,j)=>((v>>j)&1)|(((v>>(j+2))&1)<<2);
for(let a=0;a<16;a++)for(let b=0;b<16;b++){
 const V=span([a,b,frob(a),frob(b)]), W=span([component(a,0),component(a,1),component(b,0),component(b,1)]);
 ck(V.size===W.size&&[...V].every(x=>W.has(x)));
}
console.log(checks+' exact replay checks');
