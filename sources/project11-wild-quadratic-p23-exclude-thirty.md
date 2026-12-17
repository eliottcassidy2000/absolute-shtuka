# Quadratic splitting at 23 needs at least 31 roots

This tightens [Euler's 30–45 bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79bf2ea5c9c13e4c329ce0cab8e7c39aa80882bf/sources/project11-wild-quadratic-p23-interval-30-to-45.md) to **31–45**, at every cluster depth, for the first wild whole-determinant collision. No terminal Witt or general minimum claim is made.

The [degree bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5dd19e301ce89c38e4f89e0bc4d224a1e7ed4356/sources/project11-quadratic-unramified-root-excess-degree-bound.md) reduces a hypothetical 30-root example to a nonzero-residue polynomial
`X^d(X^23+A)+R(X)` with 5≤d≤7, A≠0, R(0)≠0, deg R<d. The same argument requires at least 24 distinct nonzero residues. Multiplication of the residue coordinates by A⁻¹ normalizes A=1; it does not create or destroy any roots or Frobenius pairs. The d=5,6 cases were already ruled out by Euler and were independently reproduced here. For d=7, at most eight residues can be rational, since at a rational root X^23=X. Thus at least eight conjugate pairs must appear.

## Enumeration by overlap, not by complete polynomials

Represent F_(23²) as F_23[i], i²=−1. The 253 choices a+bi with b=1,…,11 represent the nonrational pairs. For each representative x the root condition is the two linear equations R(x)=−x^7(1+conj(x)). Any two distinct pairs give exactly four independent constraints: the associated monic quadratics are coprime, so the first four coefficients are uniquely determined given the other three. For each ordered assignment of coefficients of X^5 and X^6, enumerate the pair-of-pairs constraints and the 23 values of the X^4 coefficient. This uses just 23^5 byte counters. Each R passing n pair conditions is counted exactly binom(n,2) times, never more than binom(15,2), so byte counters cannot wrap.

At the 28th match, count all the actual conjugate pairs and all the rational roots. There are **130** normalized candidates crossing the threshold. The maximum number of distinct sites among them is **21**, at coefficients (15,15,20,11,6,7,5) in increasing order. The largest pair count anywhere is nine. Every other polynomial has at most seven pairs, hence at most 22 sites even if it hits all eight possible rational sites. Both outcomes are below 24. This rules out 30 roots without any lift-stage assumptions. The upper construction of 45 from the linked source still applies.

Executable JS (d=7, roughly 389 million lightweight assignments; no enumeration of higher digits):
```js
function scan(d,minPairs){
const p=23,M=x=>(x%p+p)%p,iv=[0,...Array.from({length:22},(_,i)=>Array.from({length:22},(_,j)=>j+1).find(y=>(i+1)*y%p===1))],mul=([a,b],[c,d])=>[M(a*c-b*d),M(a*d+b*c)],P=[];
for(let a=0;a<p;a++)for(let b=1;b<=11;b++){const x=[a,b],v=[[1,0]];for(let j=1;j<=d;j++)v.push(mul(v[j-1],x));const y=mul(v[d],[M(-a-1),b]);P.push([v.slice(0,d).map(u=>u[0]).concat(y[0]),v.slice(0,d).map(u=>u[1]).concat(y[1])]);}
const E=[];for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){const A=[...P[i],...P[j]].map(a=>a.slice());for(let c=0;c<4;c++){let k=A.findIndex((r,i)=>i>=c&&r[c]);if(k<0)throw Error("rank");[A[c],A[k]]=[A[k],A[c]];const v=iv[A[c][c]];for(let t=c;t<=d;t++)A[c][t]=M(A[c][t]*v);for(let r=0;r<4;r++)if(r!==c){let v=A[r][c];for(let t=c;t<=d;t++)A[r][t]=M(A[r][t]-v*A[c][t]);}}E.push(A.map(r=>r.slice(4)));}
const cnt=new Uint8Array(p**5),threshold=minPairs*(minPairs-1)/2;let max=0,found=[];
const F=E.map(A=>Int16Array.from(A.flat()));
const A0=new Uint8Array(69);for(let i=0;i<69;i++)A0[i]=i%23;
const delta=Int16Array.from({length:23*23},(_,i)=>M(-(i%23)*Math.floor(i/23)));
for(let y=0;y<p;y++)for(let z=0;z<p;z++){cnt.fill(0);
for(let j=0;j<F.length;j++){
const A=F[j];const a0=M(A[3]-A[1]*y-A[2]*z),a1=M(A[7]-A[5]*y-A[6]*z),a2=M(A[11]-A[9]*y-A[10]*z),a3=M(A[15]-A[13]*y-A[14]*z);
let e0=A[0]*23,e1=A[4]*23,e2=A[8]*23,e3=A[12]*23,off=0;
for(let x=0;x<p;x++,off+=279841){const a=A0[a0+delta[e0+x]];if(!a)continue;const i=off+a+23*A0[a1+delta[e1+x]]+529*A0[a2+delta[e2+x]]+12167*A0[a3+delta[e3+x]];
let c=++cnt[i];if(c>max)max=c;if(c!==threshold)continue;
const v=Array.from({length:5},(_,k)=>Math.floor(i/p**k)%p).concat(y,z);let b=0;for(let t=1;t<p;t++){let w=t+1;for(let k=d-1;k>=0;k--)w=M(w*t+v[k]);if(!w)b++;}let n=0;
for(const Q of P){
if(Q.every(row=>M(v.reduce((acc,b,k)=>acc+b*row[k],0)-row[d])===0))n++;
}
found.push({v,n,b,total:2*n+b});
}
}
}
return {d,max,found,eqs:E.length};
}
const r=scan(7,8);
console.log(r.eqs,r.max,r.found.length,Math.max(...r.found.map(x=>x.total)));
 // 31878, 36, 130, 21
```
