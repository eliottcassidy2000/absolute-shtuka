# Marked multiplication: exact Witt ambiguities and which survive deeper reads

**Scope.** Finite unramified coefficient chart, one prime at a time. The operator analogue of the [four-arc Witt carry](https://github.com/eliottcassidy2000/abstract-structures/commit/57be2edb53d5bf5a3ebf4489b4d715c7b1abbe6f) needs more than the underlying Frobenius clock. The difference is detectable with one marked multiplication, and a late mark has an exact depth cost.

Fix R_m=W_m(F_(p^f)), its Witt Frobenius σ, a stride σ^s, and one or more named multipliers θ_i. A comparison here is a Z/p^m-linear endomorphism A of the additive chart, commuting with σ^s and all M_(θ_i), and normalized by A(1)=1. Write g=gcd(f,s), including g=f when s=0. For each j=1,…,f−1 use
`v_j = min_i v_p(σ^j(θ_i)−θ_i)`, truncated to m, with a zero difference counted as m.

Then:

* There are exactly **p^(g Σ_j v_j)** normalized comparisons at depth m.
* The same comparisons read at depth k≤m have exactly **p^(g Σ_j max(0,k−m+v_j))** distinct reports. This counts the image of actual depth-m comparisons, not all comparisons that solve the shallow problem.
* If the θ_i are chosen coherently in the full unramified ring, the projective limit retains only indices j fixing every θ_i exactly. If d is the degree of the unramified subfield they jointly generate, normalized compatible comparisons have g(f/d−1) p-adic parameters. On every specified k-level the finite images reach that stable image at m≥k+max(v_j finite); suppress modes already stable at the chosen k. The largest finite valuation is an exact uniform delay whenever there is a finite mode. In particular a primitive generator appearing for the first time h digits down gives unique normalized recovery at depth k after h extra digits.

Without normalization multiply both finite counts by p^(gm) or p^(gk), respectively. If an invertible comparison was specified at the residue field, the differences between allowed lifts are given by the same coefficient ideals with the additional zero-residue condition. In the late primitive example below every normalized comparison is an automorphism because it reduces to the identity.

## Proof in a single named frame

Every additive endomorphism has a unique expansion
`A=Σ_(j=0)^(f−1) M_(a_j) σ^j`.
Modulo p these are the linearized polynomials Σ a_j X^(p^j); a nonzero polynomial of degree at most p^(f−1) cannot vanish on all p^f elements. Source and target both have additive rank f², so this is a basis mod p, and lifting the determinant gives a basis over Z/p^m and at each compatible depth. This is an integral chart, not diagonalization over an extension.

The equation with σ^s says σ^s(a_j)=a_j. Witt Frobenius acts independently on Teichmüller digits, so fixed coefficients form W_m(F_(p^g)). In the equation with the multiplier θ_i the jth coefficient is a_j(σ^j θ_i−θ_i). In an unramified ring this vanishes exactly when a_j is divisible by p^(m−v_ij), where v_ij is the truncated valuation. The intersection is therefore the ideal p^(m−v_j) of that fixed Witt ring. The normalized expression is
`A = Id + Σ_(j=1)^(f−1) M_(a_j)(σ^j−Id)`.
It imposes no other relation between the a_j. Count each ideal, then reduce the ideal itself to depth k to get the projection formula. For a finite nonzero delay v_j, the coefficient disappears at a given target depth k exactly once m≥k+v_j. Arbitrarily deep compatible lifts have that coefficient zero. Exactly fixed indices form the subgroup dZ/fZ, so there are f/d−1 free nonidentity modes at the limit. This is the distinction between repeated finite ambiguity and a single ambiguity surviving the tower.

## Actual small test, and relation to original declarations

Over W_m(F₁₆) take stride two and θ=1+2t, where t mod 2 generates F₁₆. At any m≥2, all three nonidentity modes have valuation one. There are **64** normalized automorphisms at every such depth, but they *all* reduce to the identity one level earlier. Replace the multiplier with one generating already modulo 2, and every finite normalized comparison is forced. The third-coordinate case and 405 centralizer configurations were checked by independently constructing unramified polynomial quotients, Hensel-lifting Frobenius on a polynomial basis, and counting solutions of the modular matrix commutator equations by valuation-sensitive elimination.

The original [M88240](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M88240.lean#L15-L29) uses the regular representation `Algebra.leftMulMatrix` in its base-change size identity. [M83735](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M83735.lean#L14-L42) builds and compares entrywise field Frobenius within a finite extension. The experiment combines exactly those two kinds of marks but upgrades them to the **same** marked unramified coefficient lift and requires operator commutation, not just equality of sizes. The released lemmas do not assert this lift or that a generating multiplier is available; other parts must supply those facts. The proof does not handle ramification (in particular the ramified golden prime), identification of the chosen lattices across primes, or an absolute shtuka.

A tournament register realization is to name the σ-clock phases as channels and include the marked multiplier on each seam; the coefficient retained in channel j is then exactly the fixed-ring interval of digits given above. Merely counting possible readings in each reduction would miss the vanishing transition between depths. Compare the [signed two-arm recurrence](https://github.com/eliottcassidy2000/math/blob/main/research/project11_two_reciprocal_arms_signed_recurrence_fault_distance_20261215.md), which goes the other way: distinct complete boundary states never merge under a common continuation.
