# The exact degree threshold for nearest radial repairs over F₃₂

Among the 480 admissible degree-31 radial palettes, **none** reaches its unrestricted nearest repair at Boolean degree four or below. The exact minimum degree is **five** for 276 palettes and **six** for 204. Of the palettes with best unrestricted edit cost 500, 198 reach it at degree five and 162 first reach it at degree six.

| Unrestricted edit cost | First degree five | First degree six |
| ---: | ---: | ---: |
| 500 | 198 | 162 |
| 510 | 78 | 42 |

This continues the [quadratic census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b0dbd93008f77c69ab552d1e56a8fa778fb675b/research/euclid-project11-radial-quadratic-repair-census.md) and [Neményi's unique-majority obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f5eee4739b7407303d1448ecccc46527641f93f/research/nemenyi-project11-radial-quadratic-repair-obstruction-f32.md). The present result imposes Frobenius on the repair and treats every tied majority exactly. The degree is Boolean degree on the quotient by the pinned square, not degree of a reduced K-polynomial.

## Majority feasibility is linear

Write a two-translation repair as coordinatewise trace plus a quotient correction Q. Pin Q(0)=0. Frobenius has 52 orbits on the 256 quotient states. Each orbit has a set A of maximizing corrected output labels, computed on one square; weights of equivalent squares are equal. In a four-point square the set of modal labels can have size 1, 2, or 4, never 3. Every such subset of F₂² is an affine subspace. Therefore attaining the unrestricted minimum is exactly a system of binary linear equations: one constraint per independent character constant on A, and no constraint when A is the whole label space. All constraints are kept in the same global polynomial basis as in [atlas A06 and B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

Project every nonconstant squarefree monomial by XOR over the five powers of Frobenius. The cumulative scalar ranks in degrees one through eight are 0, 8, 16, 34, 42, 50, 50, 51. Projection does not increase Boolean degree and is identity on invariants. The final rank is the dimension of functions on the 52 orbits that vanish at zero. In particular degree six and seven are exactly the codimension-one even-parity subspace: lower-than-eight degree forces XOR of evaluations on all 256 states to vanish, and every orbit has odd size. Degree five has eight further independent constraints. The paired linear systems give the displayed exact threshold census. A palette with colors (2,3,1,1,1,0) on the increasing nonbinary slope orbit representatives reaches 500 at degree five; (3,2,1,1,1,0) needs degree six.

## Standalone exact replay

```js
const mul=(x,y)=>{let r=0;for(;y;y>>=1){if(y&1)r^=x;x<<=1;if(x&32)x^=37}return r};const T=x=>{let r=0;for(let i=0;i<5;i++){r^=x;x=mul(x,x)}return r};
const orb=[],seen=new Set([0,1]);for(let j=2;j<32;j++)if(!seen.has(j)){let a=[],x=j;do{a.push(x);seen.add(x);x=mul(x,x)}while(x!==j);orb.push(a)}
const div=Array.from({length:32},(_,x)=>Array.from({length:32},(_,y)=>x?Array.from({length:32},(_,i)=>i).find(i=>mul(i,x)===y):32));
const Z=Array.from({length:256},(_,i)=>{let x=(i&15)<<1,y=(i>>4)<<1;return Array.from({length:5},()=>{let j=(x>>1)|((y>>1)<<4);x=mul(x,x);y=mul(y,y);return j})});

let rep=[],seen2=new Set;for(let i=0;i<256;i++)if(!seen2.has(i)){rep.push(i);Z[i].forEach(j=>seen2.add(j))}
const pop=x=>{let a=0;for(;x;x&=x-1)a++;return a};
let mons=Array.from({length:255},(_,i)=>i+1).sort((a,b)=>pop(a)-pop(b)||a-b);
let basis=[],leads=[],dim=[];
for(let k of mons){let w=0n; for(let i=0;i<rep.length;i++)if(Z[rep[i]].reduce((r,j)=>r^+((j&k)===k),0))w|=1n<<BigInt(i);
for(let h=0;h<basis.length;h++)if((w>>leads[h])&1n)w^=basis[h];if(w){basis.push(w);leads.push(BigInt(w.toString(2).length-1))}dim[pop(k)]=basis.length}
let sig=rep.map((_,i)=>basis.reduce((r,v,j)=>r|(((v>>BigInt(i))&1n)<<BigInt(j)),0n));
let census={},mult={},bad=[],examples={};
for(let mask=0;mask<4096;mask++){let c=[1,3],f=Array(4).fill(0);c[32]=2;orb.forEach((o,i)=>{let d=(mask>>(2*i))&3;f[d]++;o.forEach(s=>c[s]=d)});if(f.some(x=>!(x&1)))continue;
let eq=[],edit=0;
for(let i=0;i<rep.length;i++){let u=rep[i],x=(u&15)<<1,y=(u>>4)<<1, a=[0,0,0,0];for(let d=0;d<4;d++){let X=x^(d&1),Y=y^(d>>1);let w=X||Y?c[div[X][Y]]:0;a[w^T(X)^(T(Y)<<1)]++}
let M=Math.max(...a),A=[0,1,2,3].filter(i=>a[i]===M);edit+=(4-M)*(i?5:1);
for(let l=1;l<=3;l++){let p=w=>pop(w&l)&1;if(A.every(w=>p(w)===p(A[0])))eq.push([i,l,p(A[0])]);}}
for(let d=2;d<=8;d++){let h=dim[d],H=BigInt(h),J=(1n<<H)-1n;let p=new Map(),ok=true;
for(let [i,l,b] of eq){let s=sig[i]&J;let v=(l&1?s:0n)|(l&2?s<<H:0n);let rhs=b;while(v){let j=v.toString(2).length-1;if(!p.has(j)){p.set(j,[v,rhs]);break}let [w,u]=p.get(j);v^=w;rhs^=u}if(!v&&rhs){ok=false;break}}
if(ok){let key=[d,edit];census[key]=(census[key]??0)+1;let n=2*h-p.size;mult[[d,edit,n]]=(mult[[d,edit,n]]??0)+1;if(!examples[key])examples[key]={mask,tuple:orb.map((_,i)=>(mask>>(2*i))&3),rank:p.size};break}
}
}
console.log({dim,census,mult,examples});
```

The check is finite and makes no assertion about integral Witt descent. Outside degree bounds, reproducing the scalar dimensions and the angular pattern of the affine majority sets over F₁₂₈ is the next comparable question.
