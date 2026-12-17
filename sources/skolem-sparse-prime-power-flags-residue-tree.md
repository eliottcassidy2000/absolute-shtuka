# Sparse prime-power Skolem phase flags: an exact residue-tree test

[Euler's degree flag](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7758b15e86ba738deed130e641383f9f6a3847c2/sources/skolem-torsion-degree-flags-cyclotomic-coupling.md) gives the exact rational budget for a consecutive frequency window. For a prescribed sparse set, a degree bound for its containing window misses actual linear dependencies and can even allow a mask that forces an unwanted extra orbit. This note gives a complete test for each proposed nested phase flag when the period is a prime power.

## The residue-tree dimension

Let L=p^a, S⊂{0,…,L−1} be the allowed exponents, and U⊂{0,…,a} be the orbit levels to erase; level j has exact order p^j, with level 0 corresponding to Z−1. Let K_a(S,U) be the rational space of polynomials supported on S divisible by all Φ_(p^j) for j in U, and let d_a be its dimension. At a=0 it is |S| when U is empty and zero otherwise.

For a≥1 put b=p^(a−1). Bucket S by residue modulo b, and write B_occ for the occupied residues and B_full for residues with all p representatives. Put U'=U\{a}. Then
```
a ∉ U: d_a(S,U) = |S| − |B_occ| + d_(a−1)(B_occ,U')
a ∈ U: d_a(S,U) = d_(a−1)(B_full,U').
```
In the first row all remaining tests factor through Z^b−1, and the pushforward just sums the coefficients in each bucket. It surjects onto the occupied support and the kernel dimension is the excess number of labels. In the second row Φ_(p^a)=1+Z^b+…+Z^((p−1)b); since deg F<pb, divisibility is equivalent to F=Φ_(p^a)G with deg G<b. Each coefficient of G appears identically on all p representatives, so only full buckets remain. On all lower phases Φ_(p^a) is the nonzero constant p. This proves the recursion. A single prescribed mask uses a geometric sum of ambient residue-tree sizes, hence O(p^a) simple operations with dense occupancy arrays; sparse maps require only the occupied nodes (bounded by O(a|S|)).

## Exact flags, not just upper bounds

For a nonzero rank r, U is realizable as the **exact** erased mask of an r-dimensional coefficient span iff
```
d(S,U) ≥ r,   and   d(S,U∪{j}) < d(S,U) for every j∉U.
```
Necessity of the second test follows because an equal-dimensional subspace is the whole space. For sufficiency, a rational vector space is not a union of finitely many proper linear subspaces: choose a vector outside the extra-orbit kernels, then extend to r independent rows in K(S,U).

For the whole successive-degree profile impose this test at every nonzero rank, plus the nesting rule (U can only shrink) and equality of masks when rank is unchanged. Ranks advance by at most one per coefficient row. These tests are sufficient simultaneously. At a step adding a row, the old span is contained in the new K; avoid it and the finitely many additional-orbit kernels, all proper subspaces by the conditions. At a rank-neutral step use a zero row. This construction works over Q; after clearing denominators it gives integer coefficients, with no additional height estimate claimed. Counting live phases at each cutoff now uses L minus the sum of φ(p^j) over the feasible erased set. Support means permitted exponents, not a requirement that every exponent occur in the resulting packet.

## Hostile controls and exact replay

At L=9, the support {0,3,6} allows F=1+Z³+Z⁶, erasing all six primitive ninth phases; with consecutive support {0,1,2}, a polynomial has degree at most two and cannot do that. Conversely on {0,3}, requesting erasure only at 1 is impossible: if F(1)=0 it vanishes on every cube-root phase, since Z³=1 there. A dimension threshold alone misses the latter forced loss. The staircase to use is full buckets versus occupied buckets, not the cardinality of the unmarked support.

For reproducibility, an independent check for (p,a)=(2,3),(3,2),(5,1) enumerated every support and every orbit-level mask, 8,320 cases. For each, form D=∏_(j∈U) Φ_(p^j), reduce each allowed monomial by monic polynomial division, and take the rank over Q of the resulting coefficient vectors. Comparing |S| minus this rank with the displayed recurrence agreed throughout. Fraction-free replay needs just the row operation R_i←pivot·R_i−entry·R_pivot for rows below a nonzero pivot.

Archive transfers: [the residue-tree Smith merge](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) separates intra-bucket occupancy from the cost inherited by the parent; [opposite dyadic clocks](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) explain why a period mark does not substitute for the module kernel; [Mondrian's paired-axis rank certificate](https://github.com/eliottcassidy2000/math/blob/f87f25f0793063659dfacd23d5cc5ba448048069/research/mondrian-24-common-forest-certificates-and-twenty-four-mechanisms.md) likewise retains the same marked labels until both local checks have run. This is an exact torsion-phase comparison, not a Skolem decision method for arbitrary characteristic roots.
