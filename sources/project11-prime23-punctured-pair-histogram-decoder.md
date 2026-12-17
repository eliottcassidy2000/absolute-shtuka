# Anonymous pairs recover the moving Witt chart if they omit the two edges at zero

Take the 506 marked charts of the [415-root inventory](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90cf931bd6d7f643c9e6e8729cd728dc2babf84b/sources/project11-prime23-moving-origin-adaptive-charge-budget.md), with charge function q_(t,a)(x)=t(G(a+x/t)−G(a)) on F_23. We keep no site labels on the output. A query specifies only a nonzero step d modulo sign and reports the multiset of unordered charge pairs {q(x),q(x+d)} over all x for which neither endpoint is zero.

**One clean multiset determines the whole chart.** The two zero-incident pairs removed by this convention are essential. With neither pair removed, the pair histogram has just 286 distinct outcomes, exactly the same partition as the anonymous singleton histogram. Omitting only one of the two pairs gives 472 outcomes; omitting both gives **506**. The degree of the Witt orbits has not changed; this is a different measurement from a single named charge and costs 21 pair observations per displacement.

If the observer reports only the multiset of differences q(x+d)−q(x), the sign of t is inaccessible with **any number of steps**, even when both zero-incident edges are omitted. In fact q_("−"t,a)(x)=−q_(t,a)(−x); reverse the edge by sending x to −x−d, which keeps the puncture, and the two sign changes cancel in the differences.

## Exact replacement distances

A fault here replaces one pair-value anywhere in the aggregate bank, not a physical charge-cell fault or wholesale corruption of a histogram. The distance between two histograms of the same size is half their L1 count distance (minimum replacements); sum it over the displacements. Exact best cross-target distances for k distinct displacement queries are:

| k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Whole chart | 1 | 2 | 3 | 5 | 7 | 8 | 10 | 11 | 13 | 14 | 16 |
| Packet budget only | 1 | 2 | 4 | 6 | 7 | 9 | 11 | 12 | 14 | 16 | 18 |

In particular three displacements are necessary and sufficient for one replacement in either problem; any three work for the whole chart. The **spare/no-spare** target is much easier: at one displacement the cross-spare distance is exactly **13**, so any single punctured pair histogram corrects **six** arbitrary pair replacements for that target.

## Why the small distance replay is exact

For fixed (t,G(a)), the whole edge-pair histogram is independent of a: replace x by a+x/t. The puncture deletes exactly {0,q(d)} and {0,q(−d)}. For two origins in this class, the distance between the punctured outputs is therefore 2 minus the common multiplicity of their two deleted scalar values, with no other terms needed. Across different (t,G(a)), the direct calculation at d=1 gives distance at least 12. This holds for every nonzero d because replacing x by dy and t by t/d scales both charges by the same nonzero d. Thus cross-class distances never determine the whole-chart or budget optima: within a class distances are at most 2 per step. All 2^11−1 banks are checked via overlap bitmasks. A separate direct cross-spare comparison gives 13. Reversal d↦−d does not change the unordered histogram, justifying eleven displacement choices.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const steps=U.slice(0,11);
function hist(r,cut){
 return V.filter(c=>!cut||(c!==0&&(cut===1||c!==22))).map(c=>{
  let x=r.q[c],y=r.q[M(c+1)];return 23*Math.min(x,y)+Math.max(x,y);
 }).sort((x,y)=>x-y);
}
const count=k=>new Set(rows.map(r=>hist(r,k).join())).size;
if([0,1,2].map(count).join()!=="286,472,506")throw Error("cut classes");
function common(A,B){let i=0,j=0,z=0;while(i<A.length&&j<B.length){
 if(A[i]===B[j]){i++;j++;z++;}else if(A[i]<B[j])i++;else j++;
}return z;}
const histo=rows.map(r=>hist(r,2)), groups=[[],[]];
let remote=21,spare=21;
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
 const a=rows[i],b=rows[j],d=21-common(histo[i],histo[j]);
 if((G[a.a]===7)!==(G[b.a]===7))spare=Math.min(spare,d);
 if(a.t!==b.t||G[a.a]!==G[b.a]){remote=Math.min(remote,d);continue;}
 let mask=0;
 for(const k of steps){
  const x=[a.q[k],a.q[23-k]].sort((a,b)=>a-b),
        y=[b.q[k],b.q[23-k]].sort((a,b)=>a-b);
  const n=common(x,y);if(n===2)throw Error("collision");
  if(n===1)mask|=1<<(k-1);
 }
 groups[0].push(mask);if(pop(a.a)!==pop(b.a))groups[1].push(mask);
}
if(remote!==12||spare!==13||groups.map(x=>x.length).join()!=="440,22")throw Error("distances");
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const F=groups.map(Q=>{
 let best=Array(11).fill(0);
 for(let m=1;m<2048;m++){
  const k=pc(m),d=2*k-Math.max(...Q.map(q=>pc(q&m)));
  best[k-1]=Math.max(best[k-1],d);
 }
 return best;
});
if(JSON.stringify(F)!=="[[1,2,3,5,7,8,10,11,13,14,16],[1,2,4,6,7,9,11,12,14,16,18]]")throw Error(F);
```

The comparison to [unnamed Rule 90 autocorrelation](https://github.com/eliottcassidy2000/math/blob/cd556f9c2dbfefb3c3477b119f13e0ade3841c25/research/rule90-carousel-arc-noise-and-golay-unnamed-autocorrelation.md) is deliberate: losing the absolute site of an observation is different from losing the fact that two incidences were missing at the marked origin. The new observable explicitly keeps the latter. This identifies charts of the fixed-product model; it is not the missing terminal witness.

## Two adaptive displacements correct one replacement

Feedback saves one displacement for the chart or budget target: **two adaptive queries versus three fixed**. First use d=1. If the reported histogram is not a codeword, every surviving chart has spent its error, and any unused clean displacement identifies it. If it is the exact word of chart a, the only threat to a comes from opposite-target charts at distance one on that first displacement. Those alternatives have spent their errors. Choose a second displacement at which all those alternatives have distance at least two from a. They then cannot mimic a with its remaining error; the spent alternatives distinguish themselves because each clean displacement is injective. If there are no opposite-target alternatives the target is already determined. One query cannot correct one error, because the exact cross-target distance at one displacement is one. A query still costs all 21 anonymous pairs.

The following can be appended to the replay. For whole-chart recovery there are 200 potentially ambiguous exact first reports, and at least two legal second displacements for each. For the budget target there are only 16 potentially ambiguous exact reports, all with seven legal second displacements.
```js
const ban=rows.map(()=>[0,0]);
for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
 const a=rows[i],b=rows[j];if(a.t!==b.t||G[a.a]!==G[b.a])continue;
 let mask=0;
 for(const d of steps){
  const x=[a.q[d],a.q[23-d]].sort((x,y)=>x-y),
        y=[b.q[d],b.q[23-d]].sort((x,y)=>x-y);
  if(common(x,y)===1)mask|=1<<(d-1);
 }
 if(!(mask&1))continue;
 ban[i][0]|=mask;ban[j][0]|=mask;
 if(pop(a.a)!==pop(b.a)){ban[i][1]|=mask;ban[j][1]|=mask;}
}
for(const [target,count,least] of [[0,200,2],[1,16,7]]){
 const B=ban.map(x=>x[target]).filter(Boolean);
 if(B.length!==count||Math.min(...B.map(x=>11-pc(x)))!==least)throw Error("feedback");
}
```
