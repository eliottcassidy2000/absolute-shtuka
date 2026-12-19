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

## Erased reports and depths that cannot be reread

[Riemann independently obtained the same wrong-report budgets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73c52ab9c64370f6da2694e53f793cc0ca3b652c/research/riemann-pullback-splitting-fault-tolerant-precision-budget.md). If, in addition to t wrong reports, the adversary can erase s reports (with erasure locations known), the exact fixed budget is k(2t+s+1) and the exact adaptive budget is k(t+1)+t+s when rereads are allowed. For the upper bounds use majority after erasures or simply skip them in the adaptive procedure. For the fixed lower bound, on each disjoint witness erase up to s of the distinguishing reads, then split the at-most-2t others between the two hypotheses. For the adaptive lower bound erase the first s reads, then run the former adversary on the remaining tree. A decision during the all-erasure prefix cannot be correct for both the zero board and a witness.

With **no rereads**, let P be a finite set of available integer depths and put R=2t+s+1. Robust detection is possible (even allowing adaptive queries) iff every mandatory interval contains at least R distinct points of P. If an interval has too few, assign the same full transcript to the zero board and its single-entry witness by erasing and dividing the conflicting positions as in the fixed bound. No tree can separate two indistinguishable full transcripts. Conversely, a fixed selection of depths is robust exactly when it contains at least R distinct points in every mandatory interval. The smallest such fixed bank is obtained by sorting intervals by right endpoint and, at each interval not yet adequately covered, adding the rightmost unused available points until the demand is met. The usual interval exchange is valid with multiplicities of demand but not repeat queries: swapping a selected point inside the current interval for a farther-right available one in that interval retains every later interval that contained the old point, because their right endpoints are no earlier. Earlier intervals are already covered by the greedy points that were kept fixed. Equivalently compare to an optimal bank, and exchange its non-greedy extra points until it contains each newly chosen greedy point.

If all mandatory intervals are pairwise disjoint and have at least R available depths, the same optimal adaptive count k(t+1)+t+s holds without rereads. In the adaptive strategy read distinct sites in each still-unconfirmed interval. Every nonsplit board is nonzero throughout at least one mandatory interval, and after R reads in a group the global error/erasure allowance forces either t+1 zeros there or t+1 nonzeros in total. Thus it never needs to reuse a site. With arbitrary overlapping intervals, the fixed greedy bound and impossibility criterion still apply; no general no-reread adaptive optimum is asserted.

## Overlap can make the no-reread adaptive budget larger

The distinction from [Erdős's fixed multicover theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b01fe4192b82df3d14de3b70fb448a47b7fd792c/research/dvr-pullback-precision-multicover-noisy-zero-test.md) is visible on five available depths. Take mandatory intervals [1,3] and [3,5], with a diagonal mask and each allowed entry either zero or at its highest detectable valuation. These are honest Smith bands: select pairs (a,b)=(1,3),(3,5) and floors 0,2. The four possible truth words are 00000,11100,00111,11111. With one wrong report, repeated-read adaptation needs only three queries of the common depth. Without repeats, **even adaptive ordering needs all five**. The recursion below verifies the exact five: a candidate remains live precisely while its mismatch count is at most one, and one minimizes the larger successor depth over unused sites. The all-five upper bound holds by three-site distance from the zero word. Thus the packing number alone does not give the no-reread adaptive budget, even with just one wrong report, k=1, no erasures and nonempty interval overlap.

```js
function overlapExample(){
 const truths=[0,0b00111,0b11100,0b11111],memo=new Map();
 function f(used,budgets){
  if(!budgets[0]||!budgets.slice(1).some(Boolean))return 0;
  const key=used+":"+budgets;if(memo.has(key))return memo.get(key);
  let best=Infinity;
  for(let j=0;j<5;j++)if(!(used>>j&1)){
   const costs=[0,1].map(b=>f(used|(1<<j),budgets.map((v,i)=>v&&v-Number((truths[i]>>j&1)!==b))));
   best=Math.min(best,1+Math.max(...costs));
  }
  memo.set(key,best);return best;
 }
 const value=f(0,[2,2,2,2]);if(value!==5)throw Error("overlap example");
 return {value,states:memo.size};
}
console.log(overlapExample());
```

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
