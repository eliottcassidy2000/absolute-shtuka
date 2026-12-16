# Unequal truncation caps turn hidden-index verification into a subset problem

**PROVED**, in the same finite, positive-characteristic separable pencil readout as the [uniform per-jet cap theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66d128854e8a54234d00e4a671e1a53a09cffeaa/sources/project04-full-index-capped-per-jet-truncation-budget.md). The atlas's [named erasure-bank distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/meet-closed-erasure-two-loss-chain-or-six.md) motivates keeping the cap attached to its position. With unequal positive caps, finding an allowed pattern that defeats recovery is **weakly NP-complete** for binary-encoded budgets. This already holds in characteristic two, for degrees that are powers of two, with flagged erasures and no wrong whole reports. There is an exact pseudo-polynomial test for all tame radicals. This is local recovery, not specialization.

## Exact subset criterion

Buy lengths h_i with positive attached caps c_i and total loss budget L≥1. Put b_i=max(0,h_i−c_i), f=2t+e, and k=N−f. Assume k>0; otherwise no nontrivial recovery is possible. Write R for the tame radical of degree d, and set A=d+L+[R>1 and k≥2]. For every k-subset I, the bank needs at least one of:
```
sum_I h_i ≥ A,
sum_I b_i > d,
sum_I b_i = d and every b_i on I is a multiple of R.
```
Indeed the whole-report fault comparison reduces to the agreeing subset exactly as in the uniform theorem, but now the k shortest purchased lengths need not dominate because the caps move with names. On a fixed subset, attainable truncations fill a box with side intervals [b_i,h_i] intersected with sum at least Σh_i−L. Each interval has positive length. The minimum sum is max(Σb_i,Σh_i−L). At equality d, either the minimum vector is the unique baseline vector b, or it lies on a slice with a unit transfer between two coordinates when k≥2. The latter spoils divisibility for R>1; if k=1 then the only value d is already divisible by R. This proves the criterion, including the union of tests rather than a new intermediate threshold.

## Pseudo-polynomial test

At each state (number chosen, sum of purchased lengths < A, whether a selected baseline violates divisibility by R), keep the least sum of baselines. Process positions once as a zero-one knapsack, capping the cardinality at k. For a completed state the bank fails exactly when that baseline sum is less than d, or equals d with the violation flag on. Larger sums of baseline are irrelevant for fixed state. This takes O(N·k·min(A,1+Σh_i)) arithmetic operations and the corresponding two-layer memory without N. The chosen subset is also a directly verifiable short certificate of failure.

## Weak NP-hardness in the pure wild case

Reduce from exact-cardinality subset sum with positive weights a_i, target T≥1, and cardinality k. This form is NP-hard by padding a usual n-item subset-sum instance with n dummy positions: add 1 to every genuine weight, use dummy weights 1, and ask for exactly n picks with sum T+n.

Set q=k+1 and Q=qT. Choose a power of two d large enough that m=floor((d+Q−1)/k)>q max(a_i), and write ε=d+Q−1−km, so 0≤ε<k. In characteristic two this degree gives R=1. Set t=0,e=N−k and
```
h_i=m+q a_i,   c_i=2q a_i,   b_i=m−q a_i,
L=km+Q−d+1=2Q−ε>0.
```
Failure on a subset means Σh_i≤d+L−1=km+Q and Σb_i≤d−1=km−Q+ε. Thus qΣa_i lies between Q−ε and Q. The only possible multiple of q is Q, so a bad subset is exactly a solution of the original instance. All binary sizes are polynomial. This argument uses the exact readout theorem for the clean indecision side, not a single particular pencil field offered as a counterexample for every bank.

Example: weights (1,2,4,8), k=2, T=6, choose d=64. The purchased lengths are (43,46,52,64), caps (6,12,24,48), L=35; only probes 2 and 3 form a bad surviving subset. The two shortest purchased lengths, probes 1 and 2, actually pass the cap-sum test, so the uniform shortcut would incorrectly certify this bank.

## Replay

```js
function bad(h,c,k,d,R,L) {
  const A=d+L+(R>1&&k>=2?1:0);
  const F=Array.from({length:k+1},()=>new Map());F[0].set(0,[0,Infinity]);
  for(let i=0;i<h.length;i++){
    const b=Math.max(0,h[i]-c[i]), z=+(b%R!==0);
    for(let j=k-1;j>=0;j--)for(const [s,old] of F[j]){
      const v=s+h[i];if(v>=A)continue;
      const row=F[j+1].get(v)??[Infinity,Infinity];
      for(let l=0;l<2;l++)row[l|z]=Math.min(row[l|z],old[l]+b);
      F[j+1].set(v,row);
    }
  }
  return [...F[k].values()].some(([a,b])=>a<d||b<=d);
}
function brute(h,c,k,d,R,L){
  const N=h.length;
  for(let mask=0;mask<(1<<N);mask++){
    const I=Array.from({length:N},(_,i)=>i).filter(i=>mask>>i&1);
    if(I.length!==k)continue;
    function work(j,remaining,sum,good){
      if(j===k)return sum<d||sum===d&&!good;
      const i=I[j];
      for(let loss=0;loss<=Math.min(h[i],c[i],remaining);loss++){
        const v=h[i]-loss;
        if(work(j+1,remaining-loss,sum+v,good&&v%R===0))return true;
      }
      return false;
    }
    if(work(0,L,0,true))return true;
  }
  return false;
}
let seed=519;
const r=m=>((seed=(1664525*seed+1013904223)>>>0)>>>16)%m;
for(let i=0;i<12000;i++){
  const N=1+r(5), h=Array.from({length:N},()=>1+r(8)), c=Array.from({length:N},()=>1+r(6));
  const k=1+r(N), d=1+r(14), L=1+r(12);
  const div=Array.from({length:d},(_,i)=>i+1).filter(x=>d%x===0),R=div[r(div.length)];
  if(bad(h,c,k,d,R,L)!==brute(h,c,k,d,R,L))throw Error([h,c,k,d,R,L]);
}
const hh=[43,46,52,64],cc=[6,12,24,48],S=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
 if(bad([hh[i],hh[j]],[cc[i],cc[j]],2,64,1,35))S.push([i+1,j+1]);
if(JSON.stringify(S)!=="[[2,3]]")throw Error(S);
```
