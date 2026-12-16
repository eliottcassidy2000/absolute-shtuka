# Inverting a primary quartic repair census: sharp rank cutoff and precision

2026-12-16. The [quartic complementary reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97ce6dc8629feed792268596be40fc4b4806591b/notes/quartic-frobenius-cross-ratio-descends-to-one-base-field-operator.md) replaces the marked semilinear comparison by a smaller-field operator. The [Jordan count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9f967faa0f9fb66fd59cf602f91212a6e2b2802/notes/quartic-frobenius-median-all-jordan-types-exact-rank-count.md) computes the repair ranks from the primary partitions. Here is the inverse problem for **one named primary factor**, with sharp cutoffs even on genuine quartic carriers.

Fix an irreducible polynomial f of degree d over F_q and primary module length n, so that Q=q^d is the residue-field size. Let H_j count invariant submodules of primary length j; in the quartic realization they give optimal repairs of rank 2dj. Assume n is known, for instance from the characteristic polynomial f^n. Write λ'_i for the number of primary blocks of length at least i and S_i=Σ_(a≤i)λ'_a. The full primary partition is uniquely and constructively determined by the census. Two sharp observations:

1. It is enough to read only H_1,…,H_floor(n/2), exactly. No shorter initial segment is sufficient in general.
2. For n≥2, it is enough to read the entire census modulo **Q^n**. Modulo **Q^(n−1)** is insufficient even if the entire census, the characteristic polynomial, and every subset meet/join rank are supplied on a genuine quartic example.

## The triangular primary decoder

Any length-j submodule not killed by f^(j−1) is cyclic of length j. The others are exactly the length-j submodules of ker f^(j−1), whose truncated type is already known at the previous stages. Subtract that known count (using the primary formula) from H_j. A cyclic length-j submodule has Q^j−Q^(j−1) generators, and there are Q^S_j−Q^S_(j−1) vectors of exact length j. The remainder is exactly
     
    Q^[S_(j−1)−(j−1)] (Q^λ'_j−1)/(Q−1)
     
if λ'_j>0, and zero if λ'_j=0. It is strictly increasing in λ'_j on possible types. This is the primary repair form of the classical abelian p-group count reconstruction; compare [Hironaka's subgroup zeta theorem](https://arxiv.org/abs/1410.4326). Here the observable is the descended median rank polynomial of the named operator, not the general group lattice.

Let k=floor(n/2). After recovering λ'_1,…,λ'_k, if at most one block reaches k, the remaining total length forces the whole tail. If at least two reach k, the truncated length is at least 2k, and there is at most one leftover box; again the type is forced. For sharpness at n=2m use (m,m) vs (m+1,m−1); at n=2m+1 use (m+1,m) vs (m+2,m−1), dropping a size-zero block. They agree in columns through m−1 and differ at m. The two-block ambiguities in fact have matching every coefficient except H_m (and its dual size n−m when odd); their differences there are exactly Q^m. To see this, for a sum of cyclic modules of lengths a≥b, project onto the first summand and keep the intersection in the second. If projection and intersection have lengths i and j−i, both are uniquely specified within their respective cyclic summands. The remaining choices are graphs of maps from the projected submodule into the second summand modulo the intersection. There are Q^min(i,b−j+i) such maps. Summing over possible i gives Σ_(u=0)^min(j,b,n−j)Q^u.

## Sharp coefficient precision and a rank-one counterexample

If two types first differ in column j, put b equal to the smaller of their two column heights. Their first differing coefficient H_j has ordinary prime valuation given by the exact Q-power
     
    Q^[S_(j−1)−j+1+b].
     
Indeed the number obtained after removing this Q-power is (Q^u−1)/(Q−1) for a positive column difference u, which is a unit at the characteristic prime. Since the larger type has S_(j−1)+b+1≤n, the exponent is at most n−j≤n−1. Therefore congruence modulo Q^n cannot hide that first differing coefficient. The same triangular computation gives a decoder with no need to identify individual optimal spaces.

For the lower precision veto work over F_Q with one eigenvalue. Compare the zero nilpotent and a square-zero nilpotent of rank one in dimension n. Let L⊂K be its image line inside its kernel hyperplane. A j-subspace D is invariant exactly if D⊆K or L⊆D. To count missing j-subspaces first choose W=D∩K of dimension j−1 not containing L. There are Q^(j−1)[n−2 choose j−1]_Q choices by projecting K along L and taking a graph. Then choose D above W by adjoining one vector normalized to have fixed nonzero image in the 1-dimensional ambient quotient by K. There are Q^(n−j) choices modulo W. Thus the difference of the two rank-count polynomials, with u marking the submodule dimension, is
    
    Q^(n−1) · Σ_(j=1)^(n−1) [n−2 choose j−1]_Q u^j.
     
Hence **all** counts alias mod Q^(n−1), and the line counts differ by exactly Q^(n−1). At Q=5,n=3 the difference is 25u+25u², explaining 31 versus 6 in the existing count. Both nilpotents always satisfy the complementary condition of the quartic carrier over F₅ (the polynomial T(T−1) has nonzero scalar term after the normalization), so all pair/composite ranks also agree and both are actual descended-operator cases. The same count identity transfers to any named primary of residue size Q through the primary module formula; geometric realization for a chosen f still requires the complement test.

## What remains marked

One primary factor is essential to this formulation. In a product of primary rank polynomials with no factor labels, the polynomial alone cannot tell which of two equal-degree distinct eigenvalues carries a particular type. For example over F₅ take two permitted distinct scalar eigenvalues λ,ν of equal multiplicity and put the two different partitions above at λ and ν in opposite orders. The characteristic polynomial and product census are unchanged while the named primary components change. Choose the actual permitted eigenvalues using the same complementary test; the abstract alias does not provide a new global obstruction. This is not a cross-prime result.

Archive connections: [the cross-ratio rank tie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md) retains the actual operator; [Witt mixed rank and Smith exponents](https://github.com/eliottcassidy2000/absolute-shtuka/blob/53c88d78977564f1beee1a8ad1335c93ba49277f/notes/witt-reduction-mixed-rank-boundary-and-smith-invariants.md) identifies a separate precision index from exact layers; [frozen Frobenius probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/translations/absolute-shtuka/frozen-versus-moving-frobenius-probes.md) distinguish labels from histogram data. The count modulus here is a modulus on integers counting repairs, not reduction of the operator modulo a higher Witt digit.
