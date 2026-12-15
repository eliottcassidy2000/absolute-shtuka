# Angular Smith factors and the generator phases they average away

The [three-band rank-two theorem](https://github.com/eliottcassidy2000/math/blob/fb6b73aca8ccde90db520967ebb8dadeda50574b/research/scalar-angular-two-long-rank-two-smith-conjecture.md) measures the generator-averaged angular transform. Keeping the same tame angular weight but retaining the wild generator phases yields a different transform. Its complete Smith spectrum is given below, in every rank. The [three-mark atlas test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/translations/absolute-shtuka/scalar-three-node-frobenius-gluing-test.md) motivates distinguishing a shared mark from the integral data carried at that mark.

Let p be odd, B=∏ C_(p^a_i), A=max a_i, ζ a primitive p^A-th root, O=Z_p[ζ], and π=ζ−1. Write F for the unnormalized Fourier map O[B]→O^(B^∨). The units modulo p^A act by multiplication on B and inverse reindexing on the dual functions, so F is equivariant. For j∈{0,…,p−2}, retain the input summand where the Teichmüller subgroup of order p−1 acts by ω^j, and the corresponding output summand. This uses a projection with unit denominator p−1, not an average over the wild subgroup.

**Phase-retaining Smith law.** The π-exponents of that summand, with multiplicities, are
```
W(k) = Σ_i p^(A−a_i) Σ_(1≤m≤k_i) p^v_p(m),
0≤k_i<p^a_i,  Σ_i k_i≡j (mod p−1).
```
Equivalently each inner sum is k_i + Σ_(l≥1)(p^l−p^(l−1))⌊k_i/p^l⌋. Thus a digit computation gives the multiset without forming Fourier matrices.

**Proof.** In coordinate i put ζ_i=ζ^(p^(A−a_i)) and use the monic Newton polynomials N_k(X)=∏_(0≤l<k)(X−ζ_i^l) instead of the powers of X. At X=ζ_i^u the first k evaluations vanish. If u≥k, the valuation is p^(A−a_i) times the sum of p^v_p(m) over m=u−k+1,…,u. Among k consecutive integers there are at least ⌊k/p^l⌋ multiples of p^l, simultaneously for every l; equality holds at u=k. Thus the normalized evaluation matrix (divide column k by N_k(ζ_i^k)) is unit lower triangular over O. Tensor these bases across the coordinates.

For s≥0 let V_s be the reduction mod π of the preimage of π^s O^(B^∨) under F. The normalized evaluation basis shows that V_s is spanned by the reduced Newton monomials ∏(X_i−1)^k_i with W(k)≥s. Under X_i↦X_i^u, such a monomial maps to u^(Σk_i) times itself plus terms strictly higher in at least one coordinate and no lower in any. Hence the ω^j multiplicity on V_s/V_(s+1) is precisely the number of monomials of weight s with total k congruent to j. Tame projectors are integral and commute with F, so these multiplicities count the Smith exponents of the specified summand.

**Comparison with the generator-averaged angular matrix.** Let Γ be the principal-unit subgroup (units ≡1 mod p). In a nontrivial tame summand M, the coordinates above each cyclic mark C of order p^e form one regular permutation orbit of length m_C=p^(e−1) for the effective Γ action. Let I=M^Γ and let Z be the kernel of the map that sums the coordinates of each of those orbits. Then
```
M/(I+Z) ≅ ⊕_(C≠0) O/(p^(e(C)−1)).
```
Indeed each constant generator register sums to m_C times its value, while without the constancy condition the sum is surjective. Equivalently the rational projector onto I is the orbit average and its exact denominator on each orbit is m_C. The quotient is zero only in exponent p. This is an integral obstruction to a direct invariant-plus-zero-sum decomposition, not an obstruction to selecting an arbitrary complement.

Restrict F to I in weight ω^j. There the coefficient of a generator u·g is ω(u)^(-j) times the coefficient of g. Summing over u in the unit group modulo p^e kills pairings of order strictly greater than p by grouping u by its mod-p residue; trivial pairings also vanish. Pairing of exact order p with leading residue t instead yields p^(e−1)g_j ω(t)^j, where g_j=Σ_(u∈F_p^×)ω(u)^(-j)ζ_p^u. Up to transpose and generator units this is precisely g_j times the angular matrix of the three-band note. The leading binomial coefficient of g_j at degree j is nonzero mod p, and its lower coefficients vanish mod p, so v_π(g_j)=j·p^(A−1). This comparison uses 1≤j≤p−2.

For B=C_9 and j=1, the retained tame modes have π-exponents 1,5,7,11 (k=1,3,5,7). The two generator-averaged exponents are 3,9: the angular matrix before the Gauss scalar has off-diagonal weights 1 and 3 up to units. The two spectra are not obtained by deleting rows from a diagonal Smith matrix. In this example the discarded orbit split costs exactly one factor of 3. In exponent p there is no wild orbit splitting and the formula reduces to the usual degree bands for the angular matrix.

These are scalar Fourier fixtures. Neither the phase-retaining Fourier transform nor the calculation of the orbit-splitting cokernel constructs a projective Lean transfer.
