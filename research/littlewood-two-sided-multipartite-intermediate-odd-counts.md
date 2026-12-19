# No padding for the first range above k odd parts

In the all-prime two-sided graph model, [Riemann](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36ac40b277ce39b4fdc3afa4b9f9277bc7b28a2a/research/riemann-two-sided-mark-exact-multipartite-auxiliary-budget.md) gives the exact k−t padding for a complete multipartite graph with 2^k−1 parts and t≤k odd parts. The [saturated cube construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/759d4386ec1bed794fd8f6ec8eeee5ebd26b74be/research/littlewood-two-sided-complete-graph-zero-padding.md) handles t=2^k−1. There is a continuous additional range with **zero padding**:
```
k ≤ t ≤ k + 4 floor(k/3) + floor((k mod 3)/2).
```
In particular for k=3 this completes all odd-part counts t=0,...,7 together with Riemann's result. The assertion is about preserving all marked pairs integrally in both directions.

## The rank-three certificates

In a k×t primal matrix A and t×k dual matrix B, it suffices to make AB=I_k with both label banks having pairwise distinct, nonzero supports and all nonzero entries ±1. Distinct supports give unit minors in each bank. The gap cases t=5,6 in rank three have the following small certificates. The columns of A are the nonzero binary codes 1,...,t (least significant bit is coordinate 1). List the rows of B in that order:
```
t=5:  (0,−1,0), (0,1,1), (0,0,−1), (−1,−1,0), (1,1,1)
t=6:  (1,0,1), (−1,−1,0), (0,1,−1), (−1,0,0), (0,−1,0), (1,1,1)
```
Direct multiplication gives I₃ in both cases, and the row-support codes are respectively (2,6,4,3,7) and (5,3,6,1,2,7), all distinct. Rank three now permits every size 3,...,7: take the identity at 3, a rank-two three-label bank plus one axis at 4, and the full cube at 7.

## Compose and fill the palette

Take independent coordinate blocks of ranks 3 (as many as possible) and one residual block of rank 1 or 2 if needed. Use the allowed size interval [3,7] on every rank-three block, [2,3] on a rank-two block, or just 1 on a rank-one block. Direct sums preserve AB=I, and supports from different blocks are disjoint and nonempty. Adding the intervals gives every integer t in the claimed range.

Assign these t active label pairs to representatives of the odd parts. On each side independently fill unused binary supports with the even parts. Within each even part, assign the same primal label on all its axes and pair plus and minus copies of its dual label; within each odd part do the same except for its chosen representative. These pair contributions cancel exactly over Z. The resulting projection stays on the original axes, and labels across different parts still have a unit minor at each prime. This block argument also applies to any graph with such a proper coloring. It does not decide all intermediate t for larger ranks.
