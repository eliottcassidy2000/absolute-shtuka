# Optimal noisy splitting audits for a DVR comparison bank

[Riemann's calibration theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e8968c57790668a7297e1f1ed586002c214e0c0/research/riemann-pullback-smith-splitting-exact-precision-calibration.md) and [Erdős's greedy depth budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12b372b075c6ac34b6e1f882a720ce47876ebeab/research/dvr-pullback-additivity-optimal-depth-read-budget.md) give the noiseless read count. [Shannon's marked register](https://github.com/eliottcassidy2000/math/blob/1dc720d091604e30ccb6a1acfdf8ddf69f35562c/research/dvr-pullback-defect-one-extension-register-all-precisions.md) also covers free target rows. This note extends the read budget to adversarially wrong reports, with repeated reads at a depth allowed and a global budget of at most t wrong reports in total.

At each queried depth, read whether the correction is zero. The goal is to decide whether it is zero at **every** depth, not to reconstruct its complete profile. Fix the coordinate write mask and both lists. For a writable column depth a>0 and row depth b>0 use the interval [min(a,b),max(a,b)], including [a,∞) for a free row. Omit coordinates that cannot carry a nonzero extension class. Let k be the interval packing number, equivalently the minimum number of depths meeting all intervals. For k≥1:
```
optimal fixed count     = k(2t+1)
optimal adaptive count  = k(t+1)+t.
```
If k=0 the answer is already known. This is a finite local decision model, not actual noise in the Lean reduction.

## Why the interval model is exact

For a coupling entry of valuation v<min(a,b), its generator is nonzero at depth h iff max(h−a,0)+v<min(h,b). The detectable depths form [v+1,a+b−v−1] including a ray for b infinite. This always contains the displayed mandatory interval. At v=min(a,b)−1 the detectable interval is exactly the mandatory one. Zero correction means **every** coordinate of every scaled generator vanishes. Thus any hitting set works, and each mandatory interval has an isolated witness that is indistinguishable from zero outside that interval. Greedy choosing the earliest finite right endpoint produces a hitting set and a family of pairwise disjoint witnessed intervals of equal size; for remaining aligned rays choose any point at or above the largest left endpoint.

## Fixed optimum

Read each of the k hitting depths 2t+1 times and take majorities. For a lower bound use the k disjoint witness intervals. On the zero board and an isolated witness, truth differs on exactly the queries inside that interval. At most 2t such queries lets an adversary split the disagreeing reports and make the same transcript for either input. Every interval therefore needs 2t+1 queries separately.

## Adaptive optimum

Use the same k hitting depths. Keep reading any depth not yet confirmed by t+1 zero reports. Stop and declare nonsplitting if the total number of nonzero reports across all depths exceeds t; stop and declare splitting if all k depths have t+1 zeros. Either stop is sound: the first would take more than t lies on the split board, while at a true nonzero hitting depth more than t zeros would be required to accept a nonsplit board. The first stop uses at most k(t+1)−1 zeros and t+1 nonzeros; the second uses k(t+1) zeros and at most t nonzeros. This proves the upper bound.

For the lower bound, follow a deterministic decision tree on all-zero replies. Before it may stop, each of k disjoint witness intervals must have at least t+1 visits; otherwise its isolated witness still fits. Just before the query that would first complete the last required (t+1)-st visit, at least k(t+1)−1 queries have already occurred, and that last interval has exactly t visits. Change the replies inside that interval to nonzero on its next t visits, leaving all other reports zero. Both the zero board and the last isolated witness remain possible until all t of those new visits have occurred: the former has at most t lies at the new visits, and the latter has exactly t lies at the old zero visits there. A further visit is necessary. If some visits are postponed, the intervening queries only increase the total. This gives k(t+1)+t. For exact scalar length readings the same lower bound survives because the top-valuation isolated witness always has correction length one on its interval; the same algorithm thresholds the length to a bit. The bound is for deterministic or worst-case guaranteed correctness, not a bounded-error randomized model.

For example with a and b both (2,8), the singleton intervals force two noiseless reads. With one wrong report allowed, fixed reads cost six but adaptation costs five. If re-reading is forbidden, a singleton interval makes guaranteed correction of even one wrong report impossible: the weakest nonzero entry has just one detectable depth.

## Replay

Checks the coordinate visibility formula on 40 depth/valuation models and greedy optimality on all 1,024 interval families on four depths. The adversarial budgets above follow by the explicit strategies and lower-bound transcripts.
```js
function verify(){
 const B=[1,2,3,4,Infinity],D=[1,2,3,4,5];let entries=0,boards=0;
 for(const a of [1,2,3,4])for(const b of B){
  for(let v=0;v<Math.min(a,b);v++){
   for(const h of D){
    const actual=Math.max(h-a,0)+v<Math.min(h,b);
    const expect=h>=v+1&&h<=a+b-v-1;
    if(expect!==actual)throw Error([a,b,v,h]);
   }
   entries++;
  }
 }
 const ints=[];for(let a=1;a<=4;a++)for(let b=a;b<=4;b++)ints.push([a,b]);
 const pop=x=>x.toString(2).replace(/0/g,"").length;
 for(let m=0;m<1<<ints.length;m++){
  const I=ints.filter((_,i)=>m>>i&1);
  const probes=[];for(const [l,r] of [...I].sort((a,b)=>a[1]-b[1]))
    if(!probes.some(h=>l<=h&&h<=r))probes.push(r);
  let k=Infinity;
  for(let s=0;s<16;s++)if(I.every(([l,r])=>D.some(h=>h<=4&&(s>>(h-1)&1)&&l<=h&&h<=r)))k=Math.min(k,pop(s));
  if(k!==probes.length)throw Error(JSON.stringify(I));
  boards++;
 }
 return {entries,boards};
}
console.log(verify());
```
