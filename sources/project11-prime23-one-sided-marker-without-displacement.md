# The one-sided Witt histogram costs 13 raw colors at the retained neighbor

On the 506 moving charts of the [415-root inventory](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md), use the unordered pair histogram with only the edge {0,d} omitted. Direction is marked: d can be any of the 22 nonzero field elements, not just one representative modulo sign. A supplemental encoder reads the single physical charge at x=j d, for a fixed relative site j. The receiver knows d and gets the histogram plus a color. Compare two interfaces:

| Goal and site | Encoder can normalize by d | Encoder applies one fixed lookup to the raw charge, independent of d |
|---|---:|---:|
| Entire chart, retained neighbor x=−d | 3 symbols | **13 symbols** |
| Entire chart, allowing choice of a fixed relative site j | 3 symbols | **12 symbols**, attained at j=2 |
| Packet budget alone, x=−d | 2 symbols | **3 symbols** |

The clean ternary result when d is available to the encoder was also found independently in [the one-sided fragment bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7373c5b913b91641b177634f4a20d00e1671216/sources/project11-prime23-one-sided-puncture-sharp-ternary-fragment.md). The new distinction is what happens when the single-charge encoder does not have that normalization. This is a constrained encoder theorem. It does not apply to an encoder that sees the entire histogram or merely one fixed displacement, and it does not concern transient overwrites.

## One local graph and its multiplicative orbit

For a fixed relative site j, make a graph on F_23: join the charges of any two distinct charts in the same one-sided histogram fiber at d=1. For budget-only recovery retain only cross-budget edges. An edge with equal endpoints is a loop, ruling out that site. Site x=−d means j=22. The exact fiber census has 440 singletons, 30 doubletons, and two triples. The triples imply the ternary lower bound for any normalized supplementary encoder. A three-color mask on j=22 is verified below; the packet-budget graph there consists of the two separate edges {8,9} and {15,21}.

For general d, reindex x=d y and the chart scale t as t/d. Every raw charge, including the supplemental one, is then d times the charge of the corresponding d=1 chart. An encoder using d can color the normalized charge q/d. A raw lookup independent of d must instead color the union of all scalar multiples of local edges. For nonzero values the union graph is governed exactly by the ratios of edge endpoints, closed under inverse. If there is any edge from zero, zero becomes adjacent to every nonzero charge.

At the retained neighbor zero is universal, and the only missing ratios of distinct nonzero charges are 13 and 16=13⁻¹. Multiplication by 13 has order 11, so the complement on nonzero vertices is two disjoint 11-cycles. Each color class can use at most two vertices, and two vertices can share a color only if they are adjacent in that complement. The maximum matching there is 5+5=10. Therefore the exact number of colors is 22−10+1=13. For packet budget, the only present ratios are 4 and 6=4⁻¹; 4 has order 11, so the *graph itself* has two 11-cycles and an isolated zero. That is why three raw colors still cost more than two normalized colors.

At every eligible relative site the scaled complement on the nonzero residues is triangle-free and zero is universal; the replay below checks both facts. Thus at least twelve raw colors are necessary (eleven colors for 22 nonzero sites plus one for zero). At j=2 the raw complement contains all antipodal pairs: one color per pair {x,−x} and one for zero attains twelve. The nine eligible relative sites are 2,5,7,10,12,14,17,19,22; the omitted neighbor j=1 is not among them. This is the same distinction as treating a label as absolute versus relative in the [unnamed Rule 90 autocorrelation](https://github.com/eliottcassidy2000/math/blob/cd556f9c2dbfefb3c3477b119f13e0ade3841c25/research/rule90-carousel-arc-noise-and-golay-unnamed-autocorrelation.md), not a transfer of numerical bounds.

## Exact replay

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const D=new Map();
for(const r of rows){
 const key=V.slice(1).map(x=>{const a=r.q[x],b=r.q[M(x+1)];return Math.min(a,b)*p+Math.max(a,b);}).sort((a,b)=>a-b).join();
 if(!D.has(key)) D.set(key,[]);
 D.get(key).push(r);
}
const all=[...D.values()], collisions=all.flatMap(Q=>Q.flatMap((a,i)=>Q.slice(0,i).map(b=>[a,b])));
const assert=(v,m)=>{if(!v)throw Error(m);};
assert(String([1,2,3].map(k=>all.filter(x=>x.length===k).length))==='440,30,2','fibers');
function edges(j,budget=false){
 return collisions.filter(([a,b])=>!budget||pop(a.a)!==pop(b.a)).map(([a,b])=>[a.q[j],b.q[j]]);
}
function profile(E){
 return [...new Set(E.flatMap(([a,b])=>a&&b?[a*inv[b]%p,b*inv[a]%p]:[0]))].sort((a,b)=>a-b);
}
const good=U.filter(j=>edges(j).every(([a,b])=>a!==b));
assert(String(good)==='2,5,7,10,12,14,17,19,22','eligible sites');
const nonrat=j=>U.slice(1).filter(x=>!profile(edges(j)).includes(x));
assert(String(nonrat(22))==='13,16','retained complement');
for(const j of good){
 const E=edges(j), R=nonrat(j);
 assert(profile(E).includes(0),'zero must be singleton');
 const missing=(a,b)=>R.includes(a*inv[b]%p);
 for(const a of U)for(const b of U)for(const c of U)
  assert(!(a<b&&b<c&&missing(a,b)&&missing(a,c)&&missing(b,c)),'no missing triangle');
}
assert(nonrat(2).includes(22),'antipodes at 2');
const at1=edges(22),C=[0,1,1,1,2,1,1,1,2,1,0,1,0,1,2,0,2,2,0,0,2,1,2];
assert(at1.every(([a,b])=>C[a]!==C[b]),'ternary normalized coding');
assert(String(profile(edges(22,true)))==='4,6','budget ratios');
console.log({eligible:good,retainedComplement:nonrat(22),budgetRatios:profile(edges(22,true))});
```
