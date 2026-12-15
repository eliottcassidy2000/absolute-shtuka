# Whole-symbol Hamming bounds beyond normalized residue rank

The [normalized residue-rank test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a977618e3e0a0ba625558b221f0485ffb951e4b1/notes/witt-carry-whole-symbol-hamming-residue-rank-and-hidden-bit.md) supplies one binary read per observed nonzero symbol. It is sufficient, but not necessary. Here is a stronger row test, and an exact test of the bound itself that does not require any row-wise reduction.

## One binary shadow per raw symbol

For a homogeneous raw report row R_i on the binary input cube, set Z_i={x:R_i(x)=0} at its actual output precision. Let V_i be the binary annihilator of span(Z_i). Exactly the linear forms b in V_i satisfy b(x)=1 only when that whole raw symbol is nonzero. The strongest row-wise certificate selects as many independent shadows as possible from distinct rows. For m rows its exact size is

    s = min_(I ⊆ [m]) (m − |I| + dim sum_(i ∈ I) V_i).

Here is a short proof of the independent-representative step. One independent choice for every subspace is possible iff every subfamily spans at least its size. If some nonempty proper subfamily has equality, choose representatives there by induction, quotient its full span out and apply induction to the remaining subspaces. The dimension condition in the quotient follows by adjoining the equality subfamily. If every proper subfamily has strict inequality, choose any nonzero vector in one subspace and quotient its line; the loss of at most one leaves induction applicable. Necessity is immediate. For the maximum number s, append the same auxiliary space of dimension m−s to each V_i. Pick m independent representatives by that criterion, project back, and retain s independent projections. The reverse inequality follows because at most m−|I| representatives were taken outside I.

Every selected shadow nonzero certifies a different raw nonzero symbol, so the [all-radii binary matching theorem](https://github.com/eliottcassidy2000/math/blob/85bd3b1721d6ad8c53e4b9c140f24ac4e0a8592f/research/witt_carry_antitone_all_fault_thresholds_20261215.md) supplies s fixed named input bits for every radius. This does not postprocess previously corrupted symbols.

For example, modulo 4 the two rows (x+y,x+3y) have normalized residue rank one. The respective binary shadows x and x+y mod 2 are independent: the first whole symbol is zero only at 00 and the second shadow is simply its residue. Thus two named bits still give the comparison. This replaces a valuation invariant by the *actual marked zero sets*.

## Exact test without row shadows

Fix a proposed named bank P and radius f. Let A={x:wt(R(x))≤f} and B={x:wt(x_P)≤f}. For every decreasing point-mass law μ, the inequality μ(A)≤μ(B) holds **iff** there is an injection A→B sending each x to a submask of x. One direction sums point masses. For the other, the uniform law on any nonempty lower set D gives |A∩D|≤|B∩D|. In the bipartite graph of possible downward matches, any left subset S⊆A has neighborhood B∩down(S). Apply the inequality to down(S) to get Hall's condition. This is a finite matching test for any raw report map, not only linear rows over a field. For an all-radii test keep P fixed but rerun the test at the distinct radii; there need not be a common injection for the different left sets.

The test is strictly stronger than full row-shadow rank. On three binary variables modulo 4 take rows

    (3x+3y+3z, 3x+y+3z, x+y+3z).

In input order with masks 0,1,…,7, where x is bit zero, this report is injective and its whole-symbol weights are (0,3,3,2,3,2,1,3). The last two shadow spaces are both the line spanned by full parity: the last two zero sets are respectively {0,3,6} and {0,5,6}. Even though the first shadow space is unrestricted, the maximum independent selection has size two. Yet comparing to all three named bits works for every decreasing law. At radius zero the two accepted sets agree. At radius one the pool accepts only masks 0 and 6, and the latter can be sent down to mask 2. At radius two the pool's accepted set lies inside the named one. Larger radii are automatic.

## Source boundary

The [Witt Newton preservation test](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) concerns preservation of a filtered function space. A raw whole-symbol test instead has to preserve its named zero sets (for the row certificate) or the low-weight input sets and their order relative to the named reads (for the exact test). Neither task follows from exact input recovery, equality of residual ranks, or knowing the integral determinant. The released source has not been shown to give this fault-bank interface.
