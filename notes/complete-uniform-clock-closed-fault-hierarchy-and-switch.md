# The uniform clock has one exact switch in its generalized fault hierarchy

2026-12-16. Combine the [field-independent generalized distance theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/notes/complete-clock-generalized-fault-weights-field-independent.md) and [uniform packed slit formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ece416848512f65ab2091144b4317c09d9482819/notes/complete-uniform-clock-all-component-threshold-closed-form.md). Here all M≥3 label classes have q≥1 vertices, N=Mq, and the normalized joint code has dimension N. The new part is the closed all-component formula with **no** winding condition, its exact comparison with the slit bill, and the multiplicity of early optimal banks.

Write s=aq+b, 0≤b<q, and define
     
    P(s)=a binom(q,2)+binom(b,2)+max(a−1,0)q²+[a≥1]qb;
    C(s)=P(s)+q max(0,s−(N−q)).
     
There are E=M[binom(q,2)+q²] physical edges. If A_c is the minimum erasure count leaving c or more components, and B_c the same with integer winding killed, then
     
    A_c=E−C(N−c+1),   B_c=E−P(N−c+1)       (1≤c≤N).
     
In particular the generalized code distance d_k is
     
    d_k = k(3q−1)−binom(k,2),    1≤k≤q−2;
    d_k = E−P(N−k+1),           max(1,q−1)≤k≤N.
     
There is no tied phase at the switch. In the first branch every minimum bank hides k directions by disconnection and leaves integer winding visible. In the second branch every minimum bank leaves exactly k components and kills integer winding; there is no characteristic-only optimum. This concerns complete uniform clocks and the joint code, not the winding-only sparse problem.

## The circular retained-edge count

Within a component with s vertices and class multiplicities w_i, the maximum retained count is at most
     
    sum_i binom(w_i,2) + sum_i w_i w_(i+1)
     
with indices modulo M. Move mass between any two partial classes keeping their sum fixed. This is convex: the two internal quadratic terms contribute positive curvature, with at most one adjacent bilinear term canceling it. An endpoint exchange is no worse, so repeat until at most one partial class remains. If there are fewer than M−1 full classes, a partial class between two full neighbors replaces one full seam by an extra qb≤q²; its best possible score is bounded by placing it at the end of a contiguous block of full classes. The case of M−1 full classes is different: the partial class can use both sides without losing a full seam among the other classes. This adds exactly qb. With all classes full there is an extra q² closing seam. These are exactly q max(0,s−(N−q)), and the consecutive packed configuration attains C(s), with its closing seam kept when available.

For a partition with c components, the packing inequality for P from the uniform slit proof says P(a+b−1)≥P(a)+P(b) for a,b≥1, strictly for a,b≥2 if q≥2. The correction q max(0,s−(N−q)) obeys the same inequality, since N−q≥1. Apply both repeatedly to consolidate all components other than singletons. The largest retained total is C(N−c+1), attained by one packed component and c−1 isolates. For q≥2 every optimum with a nonsingleton part has only one such part, and the retained-edge optimum is strictly decreasing in c. This proves the new radius A_c. The winding-free value B_c is the existing path formula.

## Switch and labeled banks

The field-independent theorem gives d_k=min(A_(k+1),B_k). Compare their retained totals. For 1≤k≤q,
     
    P(N−k+1)−P(N−k)=2q−k,
    C(N−k)−P(N−k)=q(q−k).
     
Thus A_(k+1) is strictly smaller exactly for k≤q−2. For k≥q, its circular bonus is zero and the B branch is strictly cheaper. For q=1 the graph is a simple cycle, and B wins throughout, giving d_k=k. For the terminal k=N use A_(N+1)=∞. This also shows why a modular-only bank cannot be optimal in the B branch: it must achieve the optimized modular B_k budget, whose potential-bucket convexity proof makes every optimal survivor integer winding-free.

In the early branch, a minimum bank isolates k vertices and retains every allowable edge among the survivors. The isolated vertices save k(3q−1) incidences minus their internal retained-clock edges counted twice, maximally binom(k,2); thus **the isolated set must be a clique**. Conversely any such clique is optimal, and because k<q the remaining diagram has all labels and every seam, including a unit winding cycle. For M≥4 the clique lies in one class or in two neighboring classes, so the exact number of labeled minimum banks is
     
    M [binom(2q,k)−binom(q,k)].
     
For M=3 the underlying clock is complete and the number is binom(3q,k). The early count is about physical erasure supports, not all subspace bases of the hidden directions. Later tied packed placements are not classified here.

For M=4 and q=3, the hierarchy starts **8,14,18,21**; only the first budget is a winding-visible optimum. For q=4 it starts **11,21,29,34**, with exactly the first two in the winding-visible regime.

The [mixed slit erasure test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7d254225ab54771cf9e3cee16cc5c5f50cf2663/notes/marked-clock-mixed-erasure-sharp-allocation.md) is a different attack budget. [Sparse winding-only distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec77a847930b2779d613313df02ed452cf59088c/notes/sparse-normalized-clock-winding-distance-is-max-cut.md) need not have this normal form. The [Lucas half-cube erasure examples](https://github.com/eliottcassidy2000/math/blob/6cc9dbaab568f06fa1c59f38d87e2f25ee4a1cb9/research/gilbreath-lucas-diagonal-half-cube-erasure-and-mixed-rank.md) likewise distinguish which relative marks survive a read, but their geometry is different. This gives no new cross-prime shtuka construction or prime-gap bound.
