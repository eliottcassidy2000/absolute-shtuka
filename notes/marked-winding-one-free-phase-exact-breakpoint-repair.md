# One free winding phase: weighted medians and exact connector-aware breakpoints

The [prescribed-index bouquet](https://github.com/eliottcassidy2000/math/blob/dd9cfd10e09dba0467d83c08d8a10381d05c6db8/research/joint-winding-prescribed-index-and-inverse-phase.md) reduces an inverse phase to a signed representative. There is a general replacement when a connected graph has exactly **one free integral circulation direction** after its winding target is fixed. With no connector cost, it is a weighted median, not in general the representative nearest zero. With connector costs, the exact physical optimum can be found by testing at most **three integer phases per changing edge**, regardless of the size of the optimal traversal counts.

## The integral solution line and the exact finite test

Orient each edge once, and prescribe the nonzero winding vector. Let the integral circulation solutions be nonempty and let the rational kernel of the winding map on circulations have dimension one. Choose one integral solution f₀ and one primitive generator g of the integer kernel. All possible net traversals are
```
f(z) = f₀+z g,   z∈ℤ.
```
For instance Smith reduction in a fundamental-cycle basis produces f₀ and g without changing the winding target. This is also how a named quotient congruence such as z≡b⁻¹ mod Δ becomes one progression, rather than testing all residues.

For each edge with g_e≠0 put b_e=−f₀,e/g_e. The candidate set consists of floor(b_e) and ceil(b_e) for every nonintegral breakpoint, and b_e−1,b_e,b_e+1 for every integral one. At each candidate evaluate
```
F(z)=Σ_e w_e |f₀,e+z g_e| + 2 C(supp f(z)),
```
where w_e>0 are traversal prices and C is the exact cheapest connection of the support, contracting its components. The [circulation–Steiner theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb70d7aa2d2a9329ca4d8aac0c3104056eb47e44/notes/unit-clock-repair-circulation-and-steiner-cost.md) realizes the least value by an Euler tour.

To see completeness, between adjacent real breakpoints every edge sign is fixed and the support is constant. Thus F is affine on that open interval: its minimum among integers is at the first or last integer in it, both included by the rule. Each integer breakpoint itself can have a different support and must also be tested. On an unbounded interval the positive weights and nonzero g force F to grow toward infinity, so the closest admissible integer to the finite end suffices. This argument never treats connector cost as convex. It reduces the phase search to O(|E|) support computations, but does not promise that each general Steiner computation is cheap.

If every feasible support is already connected, the connector vanishes. The variable cost is then Σ_(g_e≠0) w_e|g_e|·|z−b_e|, plus constants, so its real minimizers are precisely the weighted median interval of the named b_e. Check adjacent integers if that interval misses ℤ. For the bouquet family, combine the edges of each ring to use its length as its weight. The nearest signed representative is a consequence of the special breakpoint arrangement in the prescribed-index note, not a rule to export to arbitrary targets.

## The connector can change the chosen phase

Take two 4-edge rings A,B with windings (1,1),(0,−1), at opposite ends of a zero-winding bridge of R edges. Put a 12-edge ring C at the A end, with winding (1,0). These are literal marked graphs on two 4-clocks: positive or negative quarter steps give the first two rings, and C can use four first-coordinate steps and eight zero steps. All bridge steps are zero. The target (1,0) forces signed ring counts
```
(x_A,x_B,x_C)=(z,z,1−z).
```
The unconnected net cost is 8|z|+12|1−z|, which uniquely prefers z=1. But at z=1 both A and B are active, so their physical cost is 8+2R, whereas z=0 uses C alone for cost 12. All other integer phases have net cost at least 28. Thus the exact physical cost is min(12,8+2R), and for R≥3 the connector reverses the phase selection. At R=2 both phases are genuinely optimal.

This separates three pieces of the ledger: a quotient determines the **allowable phase line**, ring sizes or net edges give the **weighted median**, and supported components give the **connector toll**. The [Fibonacci winding erasure model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1781211a6dbb46d924e257904188e5aa3ae92b0/notes/joint-clock-erasure-prefix-and-bounded-winding-fibonacci-cost.md) supplied the warning that removing one comparison can change downstream support; the [coherence/cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) separates a local optimum from one that can actually be glued. The exact phase search is for a one-dimensional kernel, not a solution of general cross-prime descent.
