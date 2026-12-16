# Exact line-query budget for the mixed rank discarded by a quadratic stage

The [quadratic tower defect](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ba17a42bdae76d57efc67e07a92a63fbff3a439/notes/frobenius-quantile-tower-defect-and-one-mixed-rank.md) gives one corrective rank for each queried Y. This note separates **answering a specified query** from **reconstructing the entire correction as a query oracle**. In the finite linear chart, a rank diagram that works for every query can require exponentially many line probes, even with exact answers and feedback. Moreover all descended line probes can be constant on a genuine quadratic family.

## Exact query complexity, with one summand given

Let V=B₀⊕A over F_q, with dim A=r≥1 and dim B₀=s≥1. Give the decoder A and the splitting. The unknown B is a complement of A, hence B=Γ(f) for a unique F_q-linear f:B₀→A. The quadratic compression flag consists of the full V and zero; it is the same for every f. On a line Y the discarded defect is
```
δ(A,B;Y) = [1−dim(Y∩A)−dim(Y∩B)]/2.
```
The only informative line queries have a representative (y,x) with y≠0. The answer is zero exactly when f(y)=x, and 1/2 otherwise. Thus exact recovery of B from the whole oracle is possible.

**Theorem:** the optimal worst-case number of adaptive line probes is **s(q^r−1)**, with the same bound possible using fixed probes. Indeed query each basis column of f against all possible A-values except one; if none match, the omitted value is forced.

For the lower bound identify the additive coordinate space A with F_Q, Q=q^r. The unknown f is now a point of F_Q^s. Every equality query tests one affine hyperplane in this space, since the source coefficients y lie in the subfield. An adversary answers “not in the hyperplane” whenever at least one current candidate remains outside; otherwise the equality is forced and removes nothing. A successful transcript must leave exactly one candidate a. The product of the linear equations of all negatively answered hyperplanes is a polynomial nonzero at a and zero at every other point of F_Q^s. Reduction by Z_i^Q−Z_i cannot increase total degree. The unique reduced representative of such a function is a nonzero scalar multiple of
```
∏_i [1−(Z_i−a_i)^(Q−1)],
```
whose total degree is s(Q−1). Uniqueness follows by univariate interpolation in each coordinate. Thus at least that many negative queries occurred, proving the adaptive bound.

This is a probe-reconstruction cost for an unknown pair, not the cost of applying the exact correction once the two marked subspaces are supplied. It uses no restriction that the probing lines descend to a smaller field.

## Genuine quadratic descent: every base-field line can be blind

Let K/k be a quadratic finite-field extension, α∈K\k, and W=k^r. In (W⊕W)⊗K let X be any k-linear endomorphism of W and take the two charts
```
A_X=Γ(X+αI),   B_X=Γ(X+α^q I),    q=|k|.
```
These are actual conjugates under coefficient Frobenius and are complementary since their graph difference is a nonzero scalar. For every k-defined line the corrected overlap with either graph is zero. Indeed its rational generator (y,x) could lie in one graph only if x=(X+αI)y or x=(X+α^q I)y; the non-base coefficient forces y=0, hence x=0, impossible for a generator. Thus every descended line sees the same defect 1/2, for every X.

Yet descended **two-planes** distinguish different corrections. For r≥2 and rational y≠0 let Y be the scalar extension of the span of (y,x) and (0,y). This plane meets A_X in a line precisely when Xy−x is a k-multiple of y: a candidate vector with first coordinate y has second coordinate x+ty, where t∈K, and rationality of Xy−x forces its residual multiple to be over k after removing α. The same holds for B_X. Thus the defect of this named plane is zero when the test passes (the conjugate intersections are distinct lines), and one when it fails. Taking X=0 and X' sending e₁ to e₂, y=e₁ and x=0, gives both cases. The compressed flags and the entire descended line ledger are identical. The new rank appears at an actual two-dimensional downstream query. This is same-prime evidence for keeping the marked overlap functional, not cross-prime gluing or a rank bound on a geometric shtuka.

### All descended two-planes suffice, up to the inherent interchange

On this genuine quadratic family the statement strengthens from a single witness to an exact reconstruction threshold. Suppose two unknown maps X,X' agree on the mixed defect for all descended two-planes of the first form above. Taking x=Xy in each such test yields (X'−X)y∈ky for every rational y. A linear endomorphism preserving all lines is a scalar, so X'−X=λI (check each basis vector and each sum of two basis vectors).

Detect the remaining scalar with a second class of two-planes. Take a rational two-space U≤W, let S be a companion operator on U with eigenvalues α and α^q over K, and query the graph of X|_U+S, supported on U. It meets both charts for X in a line, so its defect is zero. For X+λI it meets the pair according to whether α+λ and α^q+λ are eigenvalues of S. The two tests occur together by conjugacy. Thus the same defect requires the unordered eigenvalue sets {α,α^q} and {α+λ,α^q+λ} to coincide. This is exactly λ=0, or in characteristic two λ=α^q−α, which really swaps the two charts and changes no query. Consequently all descended two-planes separate unordered pairs in this family, while all descended lines are identically blind. This exact minimum applies to query *dimension*, not the number of such plane queries.
