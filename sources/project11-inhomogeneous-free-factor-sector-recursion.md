# Project 11: exact sector recursion with inhomogeneous free factors

Keep the split triangular filtered Witt chart and the assumption that the factors depend only on free variables from [Euler's homogeneous multistage theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a36750e731be051bcc4ba530b7cbc6dc06c72c69/notes/project11-homogeneous-multistage-sector-descent.md). Drop total homogeneity of the factors. There is an exact ordinary-polynomial recursion **with the sector addresses retained**, and a bounded-overhead sandwich after forgetting them. This does not claim the unpadded scalar equivalence for all inhomogeneous factors.

After the triangular change, project the relation coordinates to zero. The relation rows are monomials in the relation-coordinate ideal (see [the filtered chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/faf90f06ccaa2bdbd92f45bec6b75d24621ec44b/notes/project11-triangular-witt-relation-menu.md)). The projection preserves both upper cuts and the multiplier space. It maps each stage into itself: inductively it maps the old space into itself, sends each fixed factor to itself, and sends relations to zero. In particular the projected stage equals the intersection with the free-variable subring. In that subring the recursive branch images are exactly the products of projected old outputs and fixed free factors with projected multipliers. For the reverse inclusion use pivot-free witnesses in the actual stage; no relation term is needed.

## Exact addresses

Write B=p^(n−1), free head variables X_i and T_i=X_i^B. A sector address s=(r,h) consists of 0≤r_i<B and all exponents h of the higher free digit variables. Let Z_s denote its monomial and w(s), w_τ(s) its two weights. Then the projected free-variable ring splits as a direct sum of Z_s K[T]. Multiplication of addresses takes
```
s⊕t = (r+r' mod B, h+h'),     Z_s Z_t = Z_(s⊕t) T^c,
c_i = floor((r_i+r'_i)/B).
```
Both weights are exactly additive after adding the ordinary weight of T^c. At each stage the projected subspace splits into these sectors, by induction: fixed factors are in address zero, each product of homogeneous *addresses* lands in a single address, and sums/intersections and the upper cuts preserve this decomposition. This uses no ordinary total homogeneity of a factor or an old output.

Writing V_j(s)⊂K[T] for the coefficient space at address s, put M(a)=ordinary polynomials of degree ≤a, zero for a<0. Start V_0(s)=0. The actual fresh term at u is
```
[M(k−w(u)) ∩ { τ-degree ≤ γ_j−w_τ(u) }]
 ∩ ⋂_f [ U_jf · M(k−w(u))
          + Σ_(s⊕t=u) T^c · V_j(s) · M(k−w(t)) ].
```
Then add V_j(u). Product of two subspaces means linear span of products. Negative gaps in the upper cuts mean zero. All weights, including fractional ones, are those in the source; M uses their floor implicitly. All addresses are finite when restricted to the named stage and multiplier caps. This exact membership formula permits cancellation above the fresh cut in each branch *before* intersecting the branches. The scalar is evaluated by multiplying the ordinary evaluation of each coefficient polynomial by the marked value of its sector monomial and summing. Individual sector contributions can also be tested because the sector projections preserve membership.

## A prime-independent outer test

Let d be the number of free variables. Define P_j^- by the ordinary free-variable recursion with its original multiplier degree k; define P_j^+ by the same recursion with multiplier degree k+d **only in the branch products**, keeping both output caps unchanged. Then
```
P_j^- lifts at address zero;       V_j(s) ⊆ P_j^+ for all s.
```
The first assertion is the same head embedding. For the second, each product in the formula can charge at most one carried ordinary head per free variable to its multiplier. Regardless of how the sum cancels, deg(T^c·A)≤k+d for A∈M(k−w(t)). Induct on j. A more selective bound for a single product is floor(k+w(s)−w(u)), since |c|=w(s)+w(t)−w(u). The fiber address thus tells how much head debt is actually affordable, rather than blindly charging d.

Accordingly if P_terminal^+ evaluates to zero, the original Witt terminal test passes at every depth in this split free-factor regime. If P_terminal^- has a nonzero evaluation, the original Witt test fails at every depth. The undecided middle is explicit; it contains the inhomogeneous cancellation issue and is not erased by the padded estimate. The ordinary padded first-stage and multistage matrices have prime-independent degree menus; no such claim is made for the entire exact sector space. Compare [the depth-one height estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b72e8e5fe433d02588b609b343e06bdc8c6e4a90/sources/project11-depth-one-source-height-evaluation-minor.md) and [the separated two-axis relation budget](https://github.com/eliottcassidy2000/math/blob/053a2235ec622cfe39fee6f4493301a9b5d74258/research/project11-split-witt-exact-two-degree-budgets.md). No prime-selection or global descent claim is made.

### One free unit of the carry budget

The outer multiplier cap can be sharpened to k+max(0,d−1). If any head carry occurs, the multiplier address has strictly positive head residue weight, so its ordinary coefficient has integer degree at most k−1. With at most d carries its whole ordinary multiplier has degree at most k+d−1. If there is no carry its degree is already at most k. In particular the unpadded ordinary test is exact for one free variable, in agreement with [Kaczynski's one-variable case](https://github.com/eliottcassidy2000/math/blob/4e70cce41b066ebe981a424516bfce0800982411/research/project11-split-first-stage-whole-head-equivalence.md).
