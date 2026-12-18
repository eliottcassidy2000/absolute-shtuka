# Exact operator visibility and joint kernels in the source Witt window

This is a consequence of [Heraclitus's original-source block decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4919d7b8f19a552cac1c3ccbdb036a883e58f9b/sources/heraclitus-original-witt-filtered-frobenius-kernel-blocks.md). The scope is the original ambient strict weight window, not the subspace of auxiliary certificates. No new Lean build or source-verification claim.

Use the notation there: A=K[t_l]/(t_l^(q_l+1)), q_l=p^(d_l)−1, w_l=p^(1−d_l), C=K[x_(l,j)^p], b=∏x_(l,j)^(p−1). For a box exponent γ define
```
v_γ = t^(q−γ)b.
```
Then t^u v_γ = v_(γ−u) if u≤γ coordinatewise and is zero otherwise. The weight of m v_γ is wt(m)+w·γ, for m a monomial of C. In particular the reflected exponent box is not just an analogy: it is the exact module in which the Witt derivatives are coordinatewise lowering operators.

## Exact threshold and scalar witness

For any nonzero f=Σ c_u t^u in A, the smallest weight of an input on which f acts nontrivially is **min_{c_u≠0} w·u**. Every smaller-weight basis vector is killed by every summand. Conversely choose a minimizing exponent u and use v_u. The constant term of f(v_u) is c_u v_0, and v_0 is a nonzero constant by the socle computation. Every other summand either vanishes or gives a positive-weight homogeneous vector and vanishes at the origin. The same argument isolates *each* coefficient of f individually at its own weight. Consequently
```
Ann_A(W_N) = span{ t^u : w·u >= N }.
```
The number of scalar origin-evaluation tests sufficient and necessary to recover the entire visible operator from linear scalar queries is the number of box exponents u with w·u<N. Sufficiency is the named basis test above. Necessity is dimension over K: a shorter linear map has a nonzero kernel. This does not bound nonlinear or arbitrary adaptive access models.

## Joint kernels and mixed ranks

Let A_(>=s) be the span of monomials of weight at least s, an ideal. In the m-block the pairing against the socle coefficient identifies the window with the K-linear dual of A/A_(>=N−wt(m)); t_l acts by the transpose of multiplication by t_l. For any ideal J of A, not necessarily monomial, the dimension of the simultaneous kernel of all f∈J is therefore exactly
```
sum over m in Mon(C) of dim_K A / ( J + A_(>=N−wt(m)) ).
```
Indeed a functional is killed by J iff it vanishes on the image of J in the quotient, since J is an ideal and evaluation on the unit supplies the converse containment. For a collection of operators replace it with the ideal it generates, since these operators commute. This formula keeps overlap between their constraints; the individual kernel codimensions generally cannot be added.

For a single monomial t^u, the rank on W_N is the number of (m,β) with
```
0 <= β <= q−u,    wt(m)+w·β < N−w·u.
```
Inputs m v_(u+β) map to mutually distinct output basis elements m v_β; all other inputs vanish. For example p=2 and row depths (1,2), at strict N=7/4 the ambient dimension is 8. The ranks of t_1,t_2,t_1 t_2 are 2,5,1. The joint kernel of t_1 and t_2 has dimension 2, not 8−2−5=1: the vector with m=1, γ=(1,1) is counted by both individual rank tests. The two C-monomials below N have weights 0,1. At weight 0 the allowed γ are (0,0),(0,1),(0,2),(0,3),(1,0),(1,1); at weight 1 they are (0,0),(0,1). This also shows directly the mixed derivative's first visible weight is 3/2: at the strict boundary N=3/2 it is zero, but at N=7/4 it has rank one.

## Connections checked in the archive

* [Guarded Ferrers factor-pair code](https://github.com/eliottcassidy2000/math/blob/5f84e223f4dce71ee5a0bab6974e178f007e2a8a/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md): the complement γ=q−v is literally the same exponent-box reversal. The operator acts on the reflected indices; it is not a statement about factor pairs of Witt functions.
* [Roth filtered graph lemma](https://github.com/eliottcassidy2000/math/blob/5f84e223f4dce71ee5a0bab6974e178f007e2a8a/research/roth-head-sector-vanishes-on-balanced-source-weights.md): moving a cutoff changes the first observable coefficient. Unlike the substitution problem there, here the socle functional explicitly isolates a single term, so cancellation is characterized exactly.
* [Gilbreath one- versus two-omission boundary](https://github.com/eliottcassidy2000/math/blob/5f84e223f4dce71ee5a0bab6974e178f007e2a8a/research/gilbreath-reset-capped-one-and-two-prime-omission-frontier.md): two individually measured constraints do not justify an additive joint budget. In this linear model the quotient computes the overlap exactly; the arithmetic pending-prime model does not inherit that quotient.
