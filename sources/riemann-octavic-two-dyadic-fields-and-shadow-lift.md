# Two dyadic fields, and when the quadratic height shadow lifts inside them

For a nonzero even integer β, write b=v₂(β), and use the signed quartic
[
`Qβ(Z) = Z⁴ + (2β−2)Z² + 9−2β`.
]
For a root z let K=ℚ₂(z); it is totally ramified of degree four by the [shifted Newton polygon and maximal basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cf14ec191839d6c7d40791948bd40acd2df7e/sources/riemann-octavic-dyadic-maximal-basis-and-height-order-smith.md). The [height conductor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/967cc5b518ceb348fcaf1929b0abdeca84522d62/sources/riemann-octavic-dyadic-height-order-quadratic-conductor.md) identifies a finite quadratic shadow given by q(T)=T²+βT−18. Does this particular quadratic lift into K?

| b | Signed root field K, up to ℚ₂-isomorphism | Field of a root of q | Does q have a root in K? |
|---|---|---|---|
| 1 | ℚ₂(i,√(−1+2i)), nonnormal | ℚ₂(√3) | No |
| 2 | ℚ₂(ζ₈) | ℚ₂(√6) | No |
| ≥3 | ℚ₂(ζ₈) | ℚ₂(√2) | Yes |

In particular the field is constant across b=2→3; the shadow's liftability changes. This is a statement about the signed quartic, not the unquotiented marked chart, and it does not contradict the [global rational fourth-power veto](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e5f761f3eb6454d38296d3d1fce28d334298f80b/sources/octavic-dihedral-empty-support-fourth-power-veto.md) or the [different W=√2 local field](https://github.com/eliottcassidy2000/math/blob/dfd816508ec1e25740b41940cec41f2da1f9f407/research/octavic-sqrt-two-sharp-ramification-all-exponents.md).

## Signed field

Put D=β²−8 and δ=9−2β; the two squared roots are 1−β±√D and their product is δ.

If b=1, β=2u with u odd. Write √D=2ri with r²=2−u² and r≡1 mod 4, possible since 2−u²≡1 mod 8. Thus K contains i and is obtained over ℚ₂(i) by taking the square root of a=1−β+2ri (up to conjugacy). If β≡2 mod 8, a differs from −1+2i by an element of 8ℤ₂[i]. If β≡6 mod 8, it differs from −1−2i by 4(1+i) modulo 8ℤ₂[i]. Both differences have v₂>2, while the radicands are units. Their ratios with the stated comparison radicands are squares by strong Hensel (the derivative at 1 has valuation one). This gives the claimed isomorphism. The splitting field is K(√δ)=K(√5), by the product of the squared roots and δ≡5 mod 8. Since K is totally ramified and ℚ₂(√5) is unramified quadratic, K is nonnormal, and its only quadratic subfield is ℚ₂(i): two distinct ones would make the quartic biquadratic.

If b≥2, take c²=δ with c≡β−3 mod 16. In fact (β−3)²−δ=β(β−4) is divisible by 32, and Hensel about β−3 gives such a c. Then
[
`((z+c/z)/2)² = (1−β+c)/2 ≡ −1 (mod 8)`.
]
The field therefore contains i. It also contains √D: D has squareclass 2 for b=2, and −2 for b≥3, by dividing by 8 and reducing mod 8. Hence K=ℚ₂(i,√2)=ℚ₂(ζ₈).

## Shadow and exact approach in the liftable range

The discriminant β²+72 of q has squareclasses 3, 6, 2 in the three rows above. For b=1 divide by 4 and reduce u²+18 mod 8. For b≥2 divide by 8; the remaining unit is 3 mod 8 for b=2, 1 mod 8 for b≥3. The field descriptions now give the last column using the [dyadic unit-square criterion](https://kconrad.math.uconn.edu/blurbs/gradnumthy/hensel.pdf#page=4).

For b≥3 there is also an exact comparison to the marked height generator x. In the maximal basis 1,t,e₂=t²/2,e₃=t³/4 with t=z+1, the earlier height identities give
[
`q(x)/(2β) = e₃−e₂+(β/2−1)t−3`.
]
All nonscalar terms have positive valuation, so v₂(q(x))=b+1. Moreover v₂(x)=1/2 from its explicit basis formula (the term −3e₂ uniquely attains it), hence v₂(q'(x))=3/2. Strong Hensel therefore gives a unique root α in the ball v₂(α−x)>3/2, and v₂(α−x)=b−1/2 by expanding the quadratic about x. The other root is at distance of valuation 3/2, since the difference of the roots has that valuation. This compares an actual quadratic subfield with the chosen height generator, with the exact valuation, rather than inferring a lift merely from the finite quotient.

The β=0 signed quartic is covered by the same cyclotomic-field argument and the height generator itself satisfies q; the finite-conductor statement for the nonzero addresses is not being extended to zero. No cross-prime Frobenius transport follows.
