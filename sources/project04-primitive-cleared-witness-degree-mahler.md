# Project 04: the primitive cleared numerator has exact degree and height

**Proved for the rational-function clearing step; conditional finite-degree bound for a number-field coefficient chart.** This is not a bound on the assembled Lean chart, a rebuild, or an absolute-shtuka construction.

The original [`clear` statement and construction](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M95360.lean#L125-L144) permit a *rational* ground scalar. The [ground denominator ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/be7f2e13cc2a60304f8f0438720f234bf81ba069/sources/heraclitus_project04_exact_ground_denominator_ideal.md) distinguishes rational from polynomial scalars. Here is what that distinction buys the cleared polynomial itself.

## Primitive generator

Let k ⊂ K be fields of characteristic zero, A=k[T₁,…,Tₙ], B=K[T₁,…,Tₙ], and g=P/Q nonzero and reduced in Frac(B). Assume the pole test passes, so there is a nonzero ground polynomial divisible by Q in B. Use leading-coefficient-one representatives relative to any fixed monomial order.

Let U be the greatest ground-polynomial divisor of P (divisibility tested in B); let D be the least ground-polynomial multiple of Q. For each irreducible f of A, the exponent in U is the **minimum** upstairs exponent of P among the factors of f in B. The exponent in D is the **maximum** exponent of Q among those factors. Missing factors have exponent zero. There is no ramification in this characteristic-zero polynomial base change; contraction and the derivative test are as in the denominator note. No f can divide both U and D: any upstairs pole above f would then divide P as well as Q.

All nonzero cleared polynomials obtainable by the exact source interface are
`
    H = h H₀,     h ∈ A \ {0},     H₀ = (P/U)(D/Q).
`
Indeed, if c ∈ Frac(A), the condition cP/Q ∈ B is v_f(c) ≥ v_f(D)−v_f(U) at every ground f. Horizontal factors cause no additional constraint once the pole test passes. Thus c=(D/U)h. This exhibits H₀ as the unique generator up to k×. It minimizes total degree and every coordinate degree, since these degrees are additive on products. In particular,
`
    deg(H₀) = deg(P) − deg(U) + deg(D) − deg(Q)
`
for total degree and for each individual coordinate. The polynomial-scalar witness DP/Q can carry arbitrarily large removable ground factors. The downstream [coefficient consumer](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M95360.lean#L190-L224) permits H₀: it requires a nonzero polynomial and the identity with a scalar in Frac(A), not a polynomial scalar. Its chosen nonzero coefficient may of course change.

## Finite coefficient degree buys a sharp height bound

Suppose now k ⊂ K are number fields, d=[K:k], and let M(F) be the absolute logarithmic adelic Mahler measure of a nonzero polynomial F: sum normalized local logarithmic Gauss norms at the finite places and normalized torus averages of log|F| at infinity. It is multiplicative in the additive convention M(FG)=M(F)+M(G), unchanged by nonzero scalar multiplication, and invariant under conjugation. Also M(F)≥0: recursively take the leading coefficient in one variable, using Jensen at every infinite place and the Gauss-norm inequality at every finite place, until only a common nonzero scalar remains; then use the product formula. Thus H₀ minimizes M among all allowed cleared polynomials, with exact value
`
    M(H₀) = M(P) − M(U) + M(D) − M(Q).
`

After extending to a normal closure of K over k, D is the monic least common multiple of the d conjugate copies of Q, including Q itself. The lcm is Galois-invariant by normalization and is therefore ground; divisibility of Q into a ground polynomial implies divisibility of every conjugate. In particular D divides their product. Both degree and absolute M of the quotient are nonnegative. This proves
`
  0 ≤ deg(D)−deg(Q) ≤ (d−1) deg(Q),
  0 ≤   M(D)−M(Q)   ≤ (d−1) M(Q).
`
Equality in the upper degree bound holds exactly when the d conjugate copies are pairwise coprime (unless Q is constant, when the same criterion is vacuous). Height equality can also occur with overlaps of measure zero: it holds exactly when their product divided by the lcm has M=0. This is a Mahler-height bound, not an assertion that coefficient sup-height is exactly additive.

### Sharp family and a real saving from rational scalars

Take k=ℚ, α=2^(1/d), K=ℚ(α), d≥2, and g=(T−3)^m/(T−α), m≥1. Then U=(T−3)^m, D=T^d−2 and the primitive witness is H₀=Σ_{j=0}^{d−1} α^j T^(d−1−j). Eisenstein gives [K:ℚ]=d. The d conjugate linear factors are distinct, and each has M=log(2)/d. Thus the degree and Mahler overheads are exactly d−1 and (d−1)log(2)/d. Insisting on a polynomial scalar instead increases the witness degree by m and its Mahler measure by m log(3), unbounded even at fixed d.

The archive's [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) suggests keeping the uniformity parameter separate: the local pole count, the coefficient-field degree, and the chosen probe coefficient are three different parameters. This bound supplies the first two for the displayed chart; the source still needs a separate argument controlling which finite coefficient field and which probe are available uniformly.
