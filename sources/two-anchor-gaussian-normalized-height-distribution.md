# The fixed Gaussian mark has an exact limiting height distribution

Use [the fixed algebraic mark and exact Gaussian optimizer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md): the anchors are 0 and 5, the multiplier satisfies U²=−4, and at precision 5^m the unrestricted minimum height H_m is max(|A|,|B|/2) with A+iB a unit multiple of (2−i)^m with B even.

Let F(h) be the natural density of rungs at which H_m/5^(m/2)≤h. Then
```
F(h) = 0                                            if h≤1/√5
       (2/π)(arcsin(2h)+arcsin(h)−π/2)                if 1/√5≤h≤1/2
       (2/π)arcsin(h)                                if 1/2≤h≤1
       1                                             if h≥1.
```
The same law holds along every infinite arithmetic progression of rung indices. In particular the normalized heights have liminf 1/√5, limsup 1, median 1/√2 and mean √5/π. These are statistics across precision for one fixed target, not across different target marks.

To prove it, put θ=arg(2−i). Since 2−i≡i mod 2, multiplying by i^m guarantees that the imaginary part is even; the remaining sign choice does not change the height. Thus the normalized height is max(|cos(mφ)|,|sin(mφ)|/2), with φ=θ+π/2. The ratio φ/π is irrational: if it were rational, some nonzero power of (2−i)/(2+i) would equal one, impossible because its valuations at the two distinct Gaussian primes above 5 are opposite. The geometric-series identity gives zero limiting average for every nonconstant exponential along any fixed arithmetic progression, hence uniform angular distribution (approximate intervals by trigonometric polynomials). By symmetry use t uniform on [0,π/2]. The event requires t≥arccos(h) and, when h≤1/2, t≤arcsin(2h). This gives the displayed formula. The mean comes from integrating cosine up to arctan(2) and half sine thereafter. The support is the whole displayed interval, with no limiting point masses.

The angle retains quantitative information discarded by the norm bound. Compare the [older conditional lattice-return angle example](https://github.com/eliottcassidy2000/math/blob/8d4d7004c1bd7da9160b16946d64e0693f014286/05-knowledge/results/four_orbit_heat_conditional_shape_law_at_strict_wins.md): here the distribution is an exact irrational rotation rather than a Gaussian/Haar approximation. This remains a result for a fixed two-anchor comparison.
