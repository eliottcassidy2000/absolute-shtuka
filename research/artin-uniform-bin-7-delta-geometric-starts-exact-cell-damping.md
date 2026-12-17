# Full microcell damping and consecutive starts improve the pinned Artin bound to 7Δ

Keep the uniform grid, common rescaling and exact translated mass of [Shannon's 8Δ estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3372af9ce4a190f91ca9004bee9ba596a6e23156/research/artin-uniform-bin-8-delta-exact-bin-mass.md), with the original [M14861 hypotheses](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean). Two exact local factors cancel the artifact of a moving microcell boundary. This is a paper derivation on the original arithmetic grid, not a Lean patch or replay.

## The exact full-cell damping factor

Use h=Δ, microcell length η, support β, eligible starts S and step sum S₀ as in the source. On any nonzero full microcell [jη,(j+1)η), the integrated damping is
```
∫ exp(−v/2) dv = η exp(−(j+1)η/2) Dη,
Dη = (exp(η/2)−1)/(η/2).
```
Thus the common bin mass has lower bound |S| η S₀ exp(−β/2) Dη, not just the right-endpoint approximation. All nonzero cells are indeed full by the (j+1)η≤β condition. The support and common integer part are still exactly those used in [M35510](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M35510.lean).

## The two means have one center, with a bounded phase

By the actual definition [w341811 in M39422](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M39422.lean), the offsets x_s=sη−a are a **consecutive** arithmetic progression in [0,L] with L=h−β−η. For a nonempty bin let c be its midpoint. The first x_s is in [0,η) and the last is in (L−η,L], so (L−η)/2≤c≤(L+η)/2. The average of exp(±x_s/2) is exp(±c/2) times a common centered factor bounded by C=cosh(L/4), by pairing equal and opposite offsets. This works also for a singleton.

Apply these to the actual plus and minus sums before rounding:
```
q_cell ≤ exp(β/2)/(20 Dη) · exp((h−β)/4) C = q_*,
r_cell ≤ exp(β/2)/(8 Dη) · exp(−(h−β−2η)/4) C.
```
The single q_* is independent of bin and group cell, so it is a legal common rescaling. Multiplying the two estimates gives
```
160 q_* r_cell ≤ exp(β) C² exp(η/2)/Dη²
               = exp(β) C² [(η/4)/sinh(η/4)]²
               ≤ exp(β) cosh²((h−β)/4).
```
Thus the “unknown start phase” cost is paid exactly by not discarding the exponential within the full microcell. This is a product of estimates uniform across potentially different bins; it does not incorrectly assume that a bin maximizing the probability is also the one maximizing tolerance.

The last expression increases with β at fixed h (its log derivative is 1−tanh((h−β)/4)/2>0), and increases with h. Since β≤h/4≤1/16, it is at most exp(1/16) cosh²(3/64).

## Assemble the pinned inequality

Keep the [819/500 envelope sum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc9c330a8b3f4aa1e7898a5991757939aad7dc5c/research/artin-uniform-bin-447-delta-trapezoid-kernel.md). The coefficient of hH |G|/c₁² is at most
```
4·(819/500)·exp(1/16)·cosh²(3/64) < 7.
```
Rational checks: for x=1/16, exp(x)≤1+x+x²/[2(1−x/3)]<10645/10000. For y=3/32, cosh(y)≤1+y²/[2(1−y²/12)], so cosh²(3/64)=(1+cosh(y))/2<10022/10000. Their stated rational product with 4·819/500 is 6.9899481288.

Also q_*≤exp(h/2)/20: use cosh(L/4)≤exp((h−β)/4) and Dη≥1. Thus the stand-alone term (25/4)q_*² and the damped c₁⁻¹ remainder coefficient ≤20 exp(h/2) q_* are still strictly below 7 by the [8Δ assembly](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3372af9ce4a190f91ca9004bee9ba596a6e23156/research/artin-uniform-bin-8-delta-exact-bin-mass.md). This proves the same hH(|G|+1)(c₁⁻²+c₁⁻¹) error with constant 7.

Three atlas transfers: a [common exact phase cut](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) compares the two signs before they are optimized independently; a [marked residue lattice](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) keeps the adjacency of the microcells, not merely their count; the [signed-star reports](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/three-flag-corners-signed-star-tomography.md) motivate preserving the common center that both marginals lose on their own.