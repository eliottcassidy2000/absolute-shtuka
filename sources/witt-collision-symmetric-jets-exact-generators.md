# Exact symmetric jet generators at a collision

At a collision of h named Witt slopes, model their deviations by z_i with z_i^m=0 over a field of characteristic p. For Witt depth m=p^r. Set A=(K[z_1,…,z_h]/(z_1^m,…,z_h^m))^S_h. Then a minimal homogeneous generating set of the entire unordered register consists of exactly those elementary moments e_j whose p-free part is less than m:

    1 ≤ j ≤ h and j / p^v_p(j) < m.

The indecomposable quotient A_+/(A_+)² has one dimension in precisely these degrees and zero in the others. This holds for any integer m≥2, not only powers of p. At m=2 in characteristic two the new reads have degrees 1,2,4,8,…, so a collision of 13 slopes needs four generators, with the last at order eight, not thirteen. At m=3 in characteristic three and h=10 the degrees are 1,2,3,6,9.

Here “order” means homogeneous degree in the deviations. Equality in a truncated jet does not recover labels inside a collision.

## Proof

In characteristic p the truncated ring still has the ordinary monomial basis, permuted by S_h. Therefore its invariants have a basis of the orbit sums m_λ indexed by partitions λ with at most h parts and every part below m. The ordinary symmetric polynomial ring K[e_1,…,e_h] maps onto A: each orbit sum lifts to the same ordinary monomial symmetric function. The kernel has a vector-space basis consisting precisely of m_λ with largest part at least m. No averaging by h! is used.

In degree j≤h the indecomposable line before truncation is spanned by e_j. For a partition λ of j of length ℓ with part multiplicities n_i, the coefficient of e_j modulo decomposables is, up to sign,

    C(λ) = j(ℓ−1)! / ∏ n_i!.

For completeness, calculate over Q first. To enforce distinct indices in the sum of the ℓ ordered exponent slots, use partition-lattice inclusion-exclusion. Modulo products of positive-degree symmetric functions only the one-block partition remains, with coefficient (−1)^(ℓ−1)(ℓ−1)!, multiplying the power sum of degree j. Divide by ∏ n_i! for the repeated slots and use the Newton identity for the linear term of that power sum. The result is an integer, because m_λ is an integral polynomial in the e_j, and so it can be reduced modulo p.

Write j=p^s a with p∤a. If a≥m, take λ consisting of p^s copies of a. This is in the kernel and has coefficient ±a, so e_j becomes decomposable. If a<m, then any kernel partition must have some nonzero n_i with v_p(n_i)<s: otherwise a part of size ≥m repeated a multiple of p^s already exceeds j. For such an i, write C(λ) as j/n_i times the integer multinomial on the remaining ℓ−1 slots. Its p-adic valuation is positive, so this kernel element cannot kill the indecomposable line. This proves the criterion. Graded induction gives generation, and the indecomposable quotient proves minimality.

For genuinely distinct cluster centers, factor the unordered polynomial by cluster: the reductions (X−b)^h for different centers are pairwise coprime. Unique factor lifting through the nilpotent deviation ideal recovers the named cluster polynomials without recovering names within any cluster. Thus the proper linear first-order register from the [symmetric overlap calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/97dda723054e0bc6a9d8a2d95e930812b2aced25/abstract-concepts/witt-symmetric-reads-labelled-base-cover-and-collision.md) extends to an exact higher-jet register by combining the generator degrees above per cluster. For several clusters, invariant monomial orbits are products of the separate orbits, so the registers tensor and the indecomposable dimensions add by degree.

The full register dimension is binom(m+h−1,h) by the orbit basis; the generating-set size is a different measurement. At binary first depth, e_i e_j = binom(i+j,i)e_(i+j), explicitly giving the powers-of-two sequence by Lucas' rule. This is local to the thickened collision and does not change the generic inseparable cover or yield a Lean transport.
