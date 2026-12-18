# Independently varying Witt eligibility can force an almost Cartesian tensor bank

In the [rank-one tensor support model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/232d2d361513aa2536b9e0f53ad901e6a7b2672b/sources/witt-rank-one-tensor-support-and-direction-erasure.md), work with one stipulated common integral frame. The selected tuples are a bipartite graph on the named directions of two factors, and a fault deletes all tuples that use an erased direction. A fresh supported Bézout combination is allowed after the fault.

Let the sizes of the two shores be n₁ and n₂, and fix 1≤u≤min(n₁,n₂). Require the bank to survive u−1 total direction erasures at every prime. Suppose that the primewise eligible rectangles include **all** A×B with |A|=|B|=u, with each A and B allowed to vary independently. Other eligibility rectangles, if any, have at least u names on each shore. Then the exact minimum number of stored tuples is
```
n₁ n₂ − (u−1) min(n₁,n₂).
```
In particular when n₁=n₂=n, each factor by itself needs all n names. A repeated identical row with perfectly aligned eligibility would permit n diagonal tuples, but independent eligibility requires n(n−u+1). For fixed u this is only (u−1)n fewer than the Cartesian bank. The assertion does not require any uncontrolled assumption about prime distribution.

## Exact complement criterion

An eligible u-by-u rectangle survives u−1 deletions precisely if it has a perfect matching: deleting directions is taking a vertex cover, and König's theorem applies. Equivalently by Hall, the **omitted** tuples must contain no complete i-by-(u+1−i) rectangle for i=1,…,u. In one direction a Hall-deficient set of i rows has at least u+1−i omitted columns inside the window. In the other direction extend both sides of any forbidden omission rectangle to full u-sets. The conditions for i=1 and i=u say every row and every column has at most u−1 omissions. There can therefore be at most (u−1) min(n₁,n₂) omissions.

## A cyclic interval attains the entire omission budget

First use two cyclic shores of common size n=max(n₁,n₂), and let k=u−1. Omit the tuples whose column minus row lies in one fixed cyclic interval of length k; retain the complementary interval I of length n−k. Let R be any nonempty row set of size i. Then
```
|R+I| ≥ min(n, i+n−k−1).
```
Indeed translating I does not affect the cardinality. Start with R and add {0,1} repeatedly, exactly |I|−1 times. A nonempty proper subset of the cycle gains at least one element when joined with its one-step translate. Thus at most k−i+1 columns can be omitted from **every** row of R, with zero when this expression is negative. For k=u−1 this forbids every i-by-(u+1−i) rectangle. Delete the extra names from the smaller shore to obtain the requested rectangle; each remaining name on that smaller shore still has exactly k omissions. Every u-by-u subwindow inherits the property.

One can realize this exact arithmetic test with finite integral top rows: assign a prime p_(A,B) to each required rectangle, multiply a left entry by the primes at which its label is outside A, and a right entry by the primes at which its label is outside B. There are no bad primes outside that finite list. At any larger local eligible rectangle choose arbitrary u-subsets, so the same bank works there.

## Different local margins: the same exact test, not the same optimum

If every eligible rectangle instead has dimensions a×b and the fault allowance is f<min(a,b), with all such rectangles present, the omitted graph must avoid exactly the complete rectangles
```
(a−i) × (b−f+i),   i=0,…,f .
```
A failed window after f direction losses contains the indicated empty surviving rectangle. Conversely each such omission rectangle can be extended to a window and all remaining f directions erased. Hence the u-by-u case above is the critical equal-margin case; it is not an assertion of the same tuple count for all parameters.

The distinction between [integral versus finite-residue compatibility](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) is separate from this support calculation. The [heterogeneous multicover](https://github.com/eliottcassidy2000/abstract-structures/blob/5cea313088dbfa5e7bb8115d82606334773c6a86/abstract-concepts/marked-chart-multicover-heterogeneous-adaptive-noise.md) counts coverage of rivals; here the forbidden rectangles encode losses of entire named directions. The [projective-pencil law](https://github.com/eliottcassidy2000/abstract-structures/blob/4437a9a2123eccfb1455a4488a05c4f5d2ba0a8c/concepts/exact-vs-noisy-traces/marked-projective-plane-multicover-all-orders.md) is a second example where geometry changes the optimal bank. None of these determines the basis, integral lattice, or cross-prime Frobenius transport for the posted Lean witnesses.

## Finite replay

```js
const pop=m=>{let n=0;while(m){m&=m-1;n++;}return n;};
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)
for(let u=1;u<=Math.min(a,b);u++){
 const n=Math.max(a,b),k=u-1;
 const rows=Array.from({length:a},(_,i)=>
  Array.from({length:b},(_,j)=>((j-i+n)%n<k?0:1<<j)).reduce((x,y)=>x|y,0));
 if(rows.reduce((s,x)=>s+pop(x),0)!==a*b-k*Math.min(a,b))throw Error("size");
 for(let R=1;R<(1<<a);R++){
  const i=pop(R);if(i>u)continue;
  let N=0;for(let j=0;j<a;j++)if(R>>j&1)N|=rows[j];
  if(b-pop(N)>u-i)throw Error([a,b,u,R]);
 }
}
```
