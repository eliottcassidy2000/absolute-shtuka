# Exact reflected switches throughout the blank-read staircase

The [first finite switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cec54647cf7154c3d9feecb758d0ec7f233cb4b/sources/fermat-artin-common-mode-critical-window-three-residue-clock.md) has an exact formula in one residue. This is part of an exact family away from the first-blank window. The reciprocal of the shared noise is an integer effective blank quota as in the [virtual-blank formulation](https://github.com/eliottcassidy2000/math/blob/9f6456e7e73b1030bc9d6a0075d79235760621cb/research/artin-common-offset-chebyshev-endpoint-all-degrees.md). Here we distinguish all four effective-budget residues for two signal coefficients, including the nonattainment residues of the global continuous lower bound.

## Exact allocations once the effective budget is large

Let r be a positive integer and λ=1/r. Write M=B+r and use effective quotas (k,w,v) = (interior readings, endpoint readings, r+blank readings). Thus k+w+v=M, and v≥r. Temporarily omit that last restriction. For every sufficiently large M the exact unrestricted integer minima have the following effective quotas:

    M          k       w,v
    4m         2m      m,m
    4m+1       2m+1    m,m
    4m+2       2m+1    m,m+1 in either order
    4m+3       2m+1    m+1,m+1

If any of the listed allocations has v≥r, keep just the legal entries of its row; these are all physical optima. The result is uniform in r because the unrestricted integer problem depends only on M. It makes no assertion for cases when the bound v≥r excludes all entries of the row.

At M=4m+2 with r≤m, the two optimal physical blank counts are m−r and m+1−r, and they exchange optimality on crossing λ=1/r. In terms of the lower blank count z, this gives the exact switch

    λ = 3/(B−2−4z),   B−2−4z a positive multiple of 3.

Thus one residue class of later transitions in each budget has an exact formula, not only its limiting offset from the threshold scale.

## Proof

For fixed effective quotas the loss is

    1/[k x²(1−x)²] + 1/[w(1−x)²] + 1/(v x²).

Its optimized value is exactly invariant under interchanging v,w by reflecting x about 1/2. In the unrestricted continuous problem Cauchy–Schwarz gives M V≥64 and equality forces x=1/2 and the quota shares (1/2,1/4,1/4). On the compact space of shares and x, the objective diverges at every infeasible zero quota or x endpoint. A rounded competitor is within O(M^−2) of 64, so all minima converge to the unique continuous optimum.

Write q=k−M/2, p=v−M/4, s=w−M/4, so q+p+s=0, and y=M(x−1/2). The Taylor quadratic in M V, times M², is

    128q² + 256(p²+s²) + 256(p−s)y + 640y².

The form is positive definite on q+p+s=0, as seen by eliminating y. Thus the rounded competitor sharpens localization to q,p,s,y=O(1). The minimum over x, uniformly on these bounded integer allocations, is

    M V = 64 + [256q²+(512/5)(p−s)²]/M² + O(M^−3).

For fixed k, parity forces minimal |p−s|=0 or 1 according to M−k. For M=0 mod 4 the winning quadratic cost is zero. For M=2 mod 4, q=0 and difference one beats every nonzero q. For odd M, q=±1/2 are the only contenders, and the one with even M−k wins; difference one would add 512/5. The cost gap in every case eliminates all competitors not in the table for sufficiently large M. Tied reflections are exactly tied, not ties left by the expansion. Equal endpoint quotas force x=1/2 by strict convexity of the site objective.

For the direction of the switch, use physical coordinates near λ=1/r, where only the two tied allocations can win by the strict finite gap to all others. The design with v=m<w=m+1 has unique optimal x satisfying 1/2 < x < (m+1)/(2m+1): the derivative is negative at 1/2 and positive at the upper test point (both the interior derivative and the sum of the other derivatives are positive there). Its reflected rival has x'=1−x and v'=m+1. The derivative of optimized loss with respect to λ is 1/(λ² v² x²). Since m x < (m+1)(1−x), the lower-blank design has the higher derivative. Therefore it wins just below the crossing, and its rival wins just above it.

## Archive mechanisms

* [Collatz Pell reflection test](https://github.com/eliottcassidy2000/math/commit/ed2bca288b2be22e970054c29a30d5e37f955153): a quadratic observation can identify a reflection pair; the extra register decides whether both members are admissible. Here v≥r is that physical restriction.
* [Sixth Fermat rung](https://github.com/eliottcassidy2000/math/commit/99f727cfc5b109979990f6a776c16a297f582e1d): a construction can retain gauge symmetry on its labels while its physical realizations separate. Keep the effective and physical quotas distinct.
* [Rotation/reflection of mixed Collatz packets](https://github.com/eliottcassidy2000/math/commit/fb1efbbda40639ef7a1e101728dd863d7efa43cc): separate operations that keep an observed statistic from those that reverse its marked coordinate. Here reflection keeps the variance but swaps the signs of the site displacement; the derivative in λ distinguishes the crossing sides.

This optimizes the stipulated scalar common-mode design, not a covariance derived from the Lean arithmetic grid or an absolute-shtuka reconstruction.
