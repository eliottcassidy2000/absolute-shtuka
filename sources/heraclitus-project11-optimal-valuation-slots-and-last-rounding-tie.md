# Project 11 valuation slots: exact optimum, last improvement, and last tie

This continues the [Witt relation weight crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a45038ad82e4eacb111e7c26a9d98593a53a5446/sources/heraclitus-project11-witt-relation-triangular-weight-and-sign-cost.md) along a different dependency: how a known prime valuation is placed in the coprime power factors supplying the point. The reading edition is still at `f20031208292fad021f0f4433de15fa0b350dc5a` (targeted main comparison identical).

## Source ledger

| Original | Reading edition and mathematical role |
|---|---|
| [M63695, lines 8–46](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M63695.lean#L8-L46), `w791665` | [CoprimePowerDecompositionByValuations](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/C/CoprimePowerDecompositionByValuations.lean), `valuation_partition_bounds`: q=ceil(v/r), k=floor(v/q). |
| [M63695, lines 48–124](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M63695.lean#L48-L124), `w533247 : w475321` | `factorization_data : CoprimePowerDecomposition`: send each prime to just one exponent slot, and retain the remainder in W. Sum (k−1)q log p over the prime support. |
| [M53227, lines 26–41, 43–64](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M53227.lean#L26-L64), `w959417`, `w970533 : w232470` | [RadicalAndLogarithmicPointWeights](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f20031208292fad021f0f4433de15fa0b350dc5a/Edition/P/Abc/R/RadicalAndLogarithmicPointWeights.lean), `factor_log_sum_le`, `point_and_weights_of_coprime_powers`: build the point from A,B and the factor slots, with positive bounded logarithmic heights. |
| [M53227, lines 145–193](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M53227.lean#L145-L193), `w220495`, `hident`, `hS1`, `hS2` | Stage-zero exponent uses natural truncation of (k−1)D−4(m+1)^2k. The proof separately lower-bounds log gain and upper-bounds weighted factor log; these are the edges on which an optimizer acts. |

The mathematical premise here is a given valuation profile. No method to obtain prime factorizations is asserted. This is an audit of released declarations plus a separate elementary proof, not a Lean kernel replay or a reconstruction of an absolute shtuka.

## Exact local optimizer

For v>0, pairwise coprimality of all U slots permits a prime in at most one slot. If that slot has exponent k with 1≤k≤r and its base contains q prime copies, then kq≤v, the residual W has v−kq copies, and the local logarithmic gain in `hS1`, divided by log p, is (k−1)q. For each k take q=floor(v/k). Thus the **minimal loss** from valuation v is exactly

    L_r(v) = min_{1≤k≤min(v,r)} [floor(v/k) + (v mod k)].

A prime placed only in W cannot do better. Each prime can choose its own optimizer and the product of those choices gives the original pairwise coprime slots and the exact original factorization type. Globally the optimal gain is ∑_p (v_p−L_r(v_p)) log p.

For r≥3, let A=(r−1)(r²−3r+1) and B=(r−1)³.

- A is the **last** valuation where using top exponent r is strictly worse (with q=0 interpreted as leaving the prime unassigned if v<r). For all v>A the top slot is optimal.
- B is the **last** valuation where a smaller slot ties the feasible, optimal top slot. For v>B, the top slot is the unique optimizing exponent.
- In the bound L_r(v)≤v/r+C, the sharp C is (r−1)²/r.

Proof: write v=ar+b, 0≤b<r, so the top-slot loss is a+b. If an exponent k<r strictly improves, then floor(v/k)≤a+b−1, forcing a(r−k)<b(k−1). For k≤r−2 this gives a<(r−1)(r−3)/2, already before the proposed last strict improvement. For a possible tie or improvement, floor(v/k)≤a+b gives a(r−k)<b(k−1)+k; for k≤r−2 this places a below (r−1)(r−2), the proposed last tie. For k=r−1 write a+b=(r−1)J+R, 0≤R<r−1. Its loss is a+J+R. Strict improvement asks J+R≤b−1, and then a≤(r−2)J−1≤(r−2)(b−1)−1. The maximum is reached at b=r−1, J=r−2, R=0, giving A. Weak improvement asks J+R≤b, and gives a≤(r−2)J≤(r−2)b. The maximum is reached at b=r−1, J=r−1, R=0, giving B, where r is known to be optimal because B>A. For the sharp constant, k=r gives loss a+b whenever v≥r; if v<r choose k=v and the loss is 1. Equality in the constant bound occurs at every v>B with v≡r−1 mod r. For r=2, the top slot is uniquely optimal for v≥2 and the sharp constant is 1/2.

## The original slope already admits a sharp smaller radical charge

For the **unmodified source** choice q=ceil(v/r) the loss is q+(v mod q)≤2q−1≤2v/r+1−2/r. The original `w791665` uses the weaker +1. At its chosen slope 1−2/r, the coefficient of log rad(x) can therefore be reduced from 1 to **1−2/r**, with equality at v=1. This part requires no change to the selected point.

If the point is instead built using optimal slots, one can take the smaller of 2v/r+1−2/r and v/r+(r−1)²/r **individually at each prime**. The larger radical charge in the second branch is essential for a slope 1−1/r based only on log x and log rad(x); it is not a free replacement inside the final ABC estimate.

For the actual stage-zero weighted sum, write F=4(m+1)^2. The exact optimum given the valuations is

    sum_p log(p) · max_{1≤k≤min(v_p,r)}
               max(0,(k−1)D−Fk) floor(v_p/k).

The proof is the same independent-slot argument, now with the actual truncated coefficient read from `v495401` instead of `hS1`'s unweighted gain. The radical and factor-log bounds remain useful for a global inequality in a,b,c; local optimization alone does not supply that inequality or a new ABC statement.

## Exact integer replay

```js
let checks=0;
for(let r=3;r<=45;r++){
 let bad=0,tie=0,C=-Infinity;
 for(let v=1;v<=(r-1)**3+2*r;v++){
  const a=Math.floor(v/r),b=v%r,L0=a+b;
  let L=Infinity,other=Infinity;
  for(let k=1;k<=Math.min(v,r);k++){
   const l=Math.floor(v/k)+v%k; L=Math.min(L,l);
   if(k<r)other=Math.min(other,l);
  }
  if(other<L0)bad=v;
  if(v>=r&&other===L0&&L===L0)tie=v;
  C=Math.max(C,r*L-v);
  const q=Math.ceil(v/r),loss=q+v%q;
  if(r*loss>2*v+r-2)throw Error("source bound");
  checks++;
 }
 const expect=[(r-1)*(r*r-3*r+1),(r-1)**3,(r-1)**2];
 if([bad,tie,C].join()!==expect.join())throw Error([r,bad,tie,C,expect]);
}
if(checks!==982163)throw Error("replay count");
```

Next source edge: retain the tradeoff in both stages without conflating the local valuation gain, the jet degree bound, and the stronger global radical hypothesis in `w232470`.
