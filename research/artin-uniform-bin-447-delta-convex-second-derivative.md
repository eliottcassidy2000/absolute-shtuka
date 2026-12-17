# 447Δ on the uniform Artin grid via convexity of the second derivative

The [449Δ derivation](https://github.com/eliottcassidy2000/math/blob/b8c099d38a1f5f005c1309894971e731477207d9/research/artin-uniform-bin-449-delta-convex-endpoint-budget.md) uses a trapezoid remainder Δ²/8 times the slope change. For the two rational terms the remainder is at most **Δ²/12** times the slope change. Keeping the old exponential estimate and all the original grid and normalization hypotheses gives **447Δ** with no interval computation. This is a paper derivation, not a Lean replay.

## Rational trapezoid bound

On an interval of width h write the trapezoid error as ∫ f''(x)(x−a)(a+h−x)/2 dx. If f'' is convex, its symmetric average about the midpoint is nondecreasing in distance from the midpoint. The kernel is nonincreasing in that distance. Integrating their product is therefore at most the product of their averages times h (subtract and integrate the oppositely signed product of their pairwise differences). The kernel has mean h²/12. Both (u+x)^−1 and (u+x)^−2 have convex second derivative, so the sharper error applies to both; keep h²/8 for the exponential term. Add the left half endpoint and telescope over the cells as in 449Δ.

## Assembly on the same source

Use u, M, λ, L, α, f_A, f_B as in 449Δ. Integrating the rational pieces to T, using Δ≤1/4, and keeping the exponential bound to infinity, the bound for the A coefficient divided by u with uλ/2 subtracted is now
```
L[(1−1/M)+1/(8u)+1/(96u²)+(545/256)α/u]
 + 1/16+1/(384u) + α[545/512 + (2−1/256)/u].
```
The displayed corrections relative to 449Δ only replace 1/64 by 1/96 and the rational 1/256 by 1/384. Replace u by 1 within these decreasing terms and bound α≤25/(64M) as in 449Δ. With g=109/96, k=545/256, c=1567/512, ρ=25/64 the remaining bound is
```
g(λ+log4)+25/384−1/(3M).
```
Indeed g−ρc+(1−ρk)L>1/3 for L>5/2. Put C=157/96+1/800=g+1/2+1/800. To compare with C(uλ+1) it suffices that
```
g log4+25/384−(g+1/2) ≤ (λ+1)/800+1/(3M).
```
The left side is <0.00372 using log4<1.38630. If M≤32 use 1/(3M)≥1/96; if M≥32 use λ>3 and hence (λ+1)/800>0.005. The non-A terms fit by the 449Δ non-A estimate since 1+9/64+(545/256)(5/64)<C.

Finally use the same common mass factor q<4261/10000, one-bin 640 and deterministic coefficients from 449Δ. The assembled error is bounded by
```
Δ H [ (640 C q·|G| + (25/4)q²)/c₁² + (320q·|G|)/c₁ ].
```
Each of 640 C q<446.326, (25/4)q²<1.135, and 320q<136.352 is <447. The |G| multiplier and the unit multiplier in the first bracket are paid by their corresponding terms in (|G|+1); no summing of their two coefficients is needed. Retain all hypotheses, floor identities and the common normalizer.

Archive moves: [Bring-wheel Mellin sampling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bring-rh-rational-power-mesh-sampled-mellin.md) motivates controlling the quadrature remainder before making an analytic inference, [cap-jump shell budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cap-jump-witness-collisions-monotone-shell-mesh.md) motivates retaining a finite tail on the correct component, and [Pascal right-endpoint exposure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/pascal-hole-right-endpoint-martingale.md) is a separate example in which symmetry at the boundary leaves a smaller correction than a crude bulk charge.
