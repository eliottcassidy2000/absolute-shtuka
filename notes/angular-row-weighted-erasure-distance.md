# Marked erasure distinguishes an angular map from its transpose

[The proof](https://github.com/eliottcassidy2000/math/blob/a068ac94145aef2a67f09b57b827b5b14ead93a6/research/scalar-angular-row-weighted-all-depth-erasure.md) shows that at one digit below the singleton threshold, all depths in the row-weighted balanced rank-two chart are independent. Above the first level, a pair of marks in one reduction fiber already admits a supported correction. This contrasts with the transpose-weighted code, even though the two unmarked Smith lists agree. A source projection must specify which side of the comparison carries the conductor weight; determinant or Smith data alone cannot check that orientation. This is a finite scalar reconstruction test, not an identification with a released Lean interface.

Exact replay:

```js
let c=0;
for(const [p,b,j] of [[3,2,1],[3,3,1],[5,2,2],[7,2,1]]){
const P=BigInt(p), N=P**BigInt(2*b-1), H=P**BigInt(b), mod=(x,q)=>(x%q+q)%q;
const pw=(x,n)=>{let y=1n;for(;n;n>>=1n,x=x*x%N)if(n&1n)y=y*x%N;return y};
const points=d=>{const h=P**BigInt(d),u=[];for(let x=0n;x<h;x++)u.push([1n,x]);for(let x=0n;x<h;x+=P)u.push([x,1n]);return u};
for (let d=1;d<=b;d++) {
const dose=P**BigInt(b+d-2), rows=[];
for(let e=1;e<=b;e++)for(const v of points(e))rows.push([e,v]);
const coeff=([e,v],w)=>{const t=e+d-b;if(t<=0)return 0n;const k=P**BigInt(t-1),m=mod(v[0]*w[1]-v[1]*w[0],k*P);return m%k?0n:P**BigInt(e-1)*pw(m/k,BigInt(p-1-j)*N)};
const w=[1n,0n];
if(rows.every(r=>mod(dose*coeff(r,w),N)===0n)||!rows.every(r=>mod(P*dose*coeff(r,w),N)===0n))throw Error("singleton");
if(d>=2&&!rows.every(r=>mod(dose*(coeff(r,w)-coeff(r,[1n,P])),N)===0n))throw Error("pair");
for(const r of rows)if(r[0]!==b-d+1&&mod(dose*coeff(r,w),N)!==0n)throw Error("mixed depth");
c++;
}}
console.log(c+" exact singleton and level checks, including higher-depth pair lifts");
```
