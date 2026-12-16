# All-component erasure has a closed formula on a uniform marked clock

The [general all-component threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d1f5ff519abb360d5428960b22f3934b62ca11d/notes/complete-marked-clock-all-component-erasure-thresholds.md) reduces to choosing isolated vertices and slits. For q vertices in each of M classes, that minimization has a closed form. At any prescribed number k of components with winding killed, retain one block of s=Mq−k+1 packed vertices and isolate the other k−1. At q≥2, a minimum bank never retains two nonsingleton components.

Write s=aq+b with 0≤b<q, and set
```
E(s)=a binom(q,2)+binom(b,2)+max(a−1,0)q² + [a≥1]qb.
```
The exact minimum deletion count is M(binom(q,2)+q²)−E(s). In particular the successive gaps start with q² and then repeat 2q−1,2q−2,…,q exactly M−1 times, ending with q−1,…,1. For q=2,M=4 this gives 4,7,9,12,14,17,19,20. For q=4 the first six are 16,23,29,34,38,45.

## Packing one component

By the cited full-slit normal form, a nonsingleton component lies on a path of label classes after removing a slit or a missing label. If it has occupancies w_i with 0≤w_i≤q and sum s, the retained edges are at most
```
sum_i binom(w_i,2) + sum_consecutive i w_i w_(i+1).
```
The bound holds even if the following relaxation temporarily disconnects the chosen occupancies. Exchange vertices between two non-boundary occupancies while preserving their sum. The objective is convex in the exchange: the two internal quadratic terms contribute positive curvature, canceled at most by the bilinear term if the bins are adjacent. An endpoint of the admissible exchange interval does at least as well. Repeat until at most one bin is partially filled. If the partial bin has two full neighbors, the full bins lose at least one full seam; the extra q·b cannot replace q². Otherwise the full bins plus the partial one have at most (a−1) full seams and one seam of charge qb. Hence the upper bound is E(s), attained by a contiguous run of full bins and one endpoint partial bin. If all labels are used, the missing cyclic seam supplies the single winding slit.

## Why the rest should be singletons

Define d_j=E(j+1)−E(j). For j<q this is j, and for j≥q it is q+(j mod q). Every length-l interval sum of this increment sequence is minimized by starting at j=1. Here is a discrete proof: moving an interval start forward from 1 up through q never decreases its sum, because the removed term is below q and all later terms either increase in the first ramp or are ≥q. At starts ≥q the sequence is periodic, and an interval is minimized at the start of a period: full blocks cancel, and the remaining r terms cannot have smaller sum than the r smallest increments. Thus for component sizes a,b≥1,
```
E(a+b−1)−E(a) ≥ E(b)−E(1)=E(b).
```
For q≥2 and a,b≥2 the inequality is strict: the very first slide from start 1 to start 2 increases the interval sum, and the periodic minima are no smaller than the value at q. Repeatedly transferring the mass of all but one vertex of a component into a single packed component gives the sharp upper bound on all retained edges for k components. If the actual count is greater than k the retained bound is smaller, since E increases strictly above size one. This proves the formula and exclusion of two nonsingleton components in any optimum for q≥2. For q=1 the formula still holds, but equality is not exclusive.

The optimization is purely for complete local comparison clocks. It separates the exact physical slit from a count of mixed-rank comparisons, as in the [two-port wheel transfer](https://github.com/eliottcassidy2000/math/blob/c2452c7b944da67722c0980b9509b77243a2e8ee/research/gilbreath-wheel78-two-port-transfer-no-multiturn-discount.md); it provides no cross-prime gluing.
