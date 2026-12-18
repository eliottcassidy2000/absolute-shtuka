# Exact joint defect of named Witt monomials at every strict cutoff

Use the [weighted Witt-window lowering basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a2b79880a6803d492cd1664d2cd7525bc87d86/sources/witt-strict-window-exact-annihilator-and-joint-kernels.md). For a finite named bank of monomial operators t^{u_i}, write R_N(u) for the rank of t^u in the strict weight window. Then
```
codim joint kernel at N =
  Σ_(∅≠J⊆bank) (−1)^(|J|+1) R_N(vee_(j∈J) u_j),
```
where vee is coordinatewise maximum. In particular the exact amount by which two individual ranks overcount the joint defect is R_N(u∨v), *not* generally the rank of their product R_N(u+v). Product happens to work when the two supports are disjoint, which explains why it works in the basic two-row example.

Indeed the nonzero input sets in the common basis are the upper boxes γ≥u_i, truncated by the same weight bound. Within any one such set the outputs are distinct basis vectors, so the individual kernel is exactly the span of the complementary basis subset. The joint codimension counts the union of the nonzero input sets. Intersections are the upper boxes based at coordinatewise maxima. Inclusion–exclusion yields the formula, with out-of-box exponents automatically contributing zero.

For example in one row of depth 2 over F₂ the exponent box is 0,…,3 with weight step 1/2. Test t and t². At any cutoff N>1 but N≤3/2, t² is visible while t³ is zero. The combined defect equals the rank of t alone, since ker(t)⊆ker(t²). The mixed-product rank misses the overlap entirely, while the coordinatewise maximum reads it exactly. This is a finite cutoff analogy to a nested marked comparison: a second query may sit wholly inside the first even if multiplying the two constraints annihilates their overlap.

The same formula can be packaged into one weight series when the weights are scaled to integers: write H_C(z) for the weighted monomial series of the Frobenius coefficient ring. Then the contribution of a single term R_N(u) is obtained by cumulative strict truncation of
```
H_C(z) z^(w·u) ∏_l (1−z^(w_l(q_l−u_l+1)))/(1−z^(w_l)).
```
Thus redundant operators with u_i≥u_j may be removed before any rank calculation; the minimal generator antichain is the exact retained mark. The formula is for monomial named operators in the ambient window. For arbitrary linear combinations use the linked ideal-quotient statement; the named-set formula does not extend by pretending each support monomial is a separate equation.
